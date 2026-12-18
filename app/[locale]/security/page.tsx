import type { ReactNode } from "react";
import acknowledgements from "@/data/security-acknowledgements.json";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import SmartLink, {
  LINK_CLASS,
  extLink,
  localLink,
} from "@/components/SmartLink";
import { alternatesForPath } from "@/lib/seo";
import type { SecurityAcknowledgements } from "@/types/securityTypes";
import { fetchPage, readFields, vunoraLocale, VunoraSections, type VunoraSectionMap } from "../../../lib/vunora";
import { cookies } from "next/headers";

const SECURITY_EMAIL = "security@rockylinux.org";
const PGP_KEY_PATH = "/security-pgp-key.asc";
const PGP_FINGERPRINT = "F4C0 847D 7089 F5B9 B827  E66F 3275 41AF 5CE5 F44B";
const WKD_COMMAND = `gpg --locate-keys ${SECURITY_EMAIL}`;

type Props = {
  params: Promise<{ locale: string }>;
};

const renderCode = (chunks: ReactNode) => (
  <code className="bg-muted rounded px-1 py-0.5">{chunks}</code>
);

/**
 * Builds the metadata for the security page.
 *
 * @param props - The page props.
 * @param props.params - Route params; resolves to the active locale.
 * @returns The page title, description, and hreflang alternates.
 */
export async function generateMetadata({
  params,
}: Readonly<Props>): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Security - Rocky Linux",
    description: "How to report a security vulnerability in Rocky Linux.",
    alternates: alternatesForPath(locale, "/security"),
  };
}

/**
 * Renders the security page.
 *
 * @param props - The page props.
 * @param props.params - Route params; resolves to the active locale.
 * @returns The composed page.
 */
const SecurityPage = async ({ params }: Readonly<Props>) => {
  const { data: cmsPage } = await fetchPage("security", vunoraLocale((await params).locale), ((await cookies()).get('vunora_visitor_id') ?? (await cookies()).get('supercms_visitor_id'))?.value);
  const f = readFields(cmsPage);
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("security");

  const credits = (acknowledgements as SecurityAcknowledgements)
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));

  const relatedLinks = [
    {
      title: t("related.repo"),
      description: t("related.repoDescription"),
      href: "https://docs.rockylinux.org/10/teams/rel_eng/repo/",
    },
    {
      title: t("related.cveHygiene"),
      description: t("related.cveHygieneDescription"),
      href: "https://docs.rockylinux.org/10/guides/security/cve_hygiene/",
    },
    {
      title: t("related.errata"),
      description: t("related.errataDescription"),
      href: "https://errata.rockylinux.org/",
    },
    {
      title: t("related.gpgKeys"),
      description: t("related.gpgKeysDescription"),
      href: "/resources/gpg-key-info",
    },
  ];

  const steps = [
    t("process.step1"),
    t("process.step2"),
    t("process.step3"),
    t("process.step4"),
    t("process.step5"),
  ];

  const sections: VunoraSectionMap = {
    section: (f) => (
      /* vunora-anchor: div[0]/div[0]/div[0] */
      <div className="text-center">
          <h1 className="text-3xl font-bold font-display tracking-tight sm:text-4xl">
            {f.heading_1 ?? t("title")}
          </h1>
          <p className="mt-4 text-lg leading-8">{f.para_1 ?? t("description")}</p>
        </div>
    ),
    section_2: (f) => (
      /* vunora-anchor: div[0]/div[0]/section[0] */
      <section className="mt-16">
          <h2 className="text-2xl font-bold font-display tracking-tight">
            {f.reporting_title_1 ?? t("reporting.title")}
          </h2>
          <p className="mt-4 leading-7">
            {t.rich("reporting.description", {
              link: localLink(`mailto:${SECURITY_EMAIL}`),
            })}
          </p>
          <p className="mt-4 leading-7">{f.reporting_disclosure_1 ?? t("reporting.disclosure")}</p>
        </section>
    ),
    section_3: (f) => (
      /* vunora-anchor: div[0]/div[0]/section[1] */
      <section className="mt-12">
          <h2 className="text-2xl font-bold font-display tracking-tight">
            {f.pgp_title_1 ?? t("pgp.title")}
          </h2>
          <p className="mt-4 leading-7">
            {t.rich("pgp.description", {
              code1: renderCode,
              code2: renderCode,
            })}
          </p>
          <p className="mt-4 leading-7">
            <a
              href={PGP_KEY_PATH}
              className={LINK_CLASS}
            >
              {f.pgp_download_label_1 ?? t("pgp.downloadLabel")}
            </a>
          </p>
          <p className="mt-4 leading-7">{f.pgp_wkd_label_1 ?? t("pgp.wkdLabel")}</p>
          <pre className="bg-muted mt-2 overflow-x-auto rounded px-4 py-3 text-sm">
            <code>{WKD_COMMAND}</code>
          </pre>
          <p className="mt-4 leading-7">
            <span className="font-semibold">{f.pgp_fingerprint_label_1 ?? t("pgp.fingerprintLabel")}</span>
          </p>
          <pre className="bg-muted mt-2 overflow-x-auto rounded px-4 py-3 text-sm">
            <code>{PGP_FINGERPRINT}</code>
          </pre>
          <p className="mt-4 leading-7">
            {t.rich("pgp.securityTxtNote", {
              link: localLink("/.well-known/security.txt"),
            })}
          </p>
        </section>
    ),
    section_4: (f) => (
      /* vunora-anchor: div[0]/div[0]/section[2] */
      <section className="mt-12">
          <h2 className="text-2xl font-bold font-display tracking-tight">
            {f.scope_title_1 ?? t("scope.title")}
          </h2>
          <p className="mt-4 leading-7">{f.scope_description_1 ?? t("scope.description")}</p>
          <p className="mt-4 leading-7">{f.scope_upstream_1 ?? t("scope.upstream")}</p>
          <p className="mt-4 leading-7">
            {t.rich("scope.bugs", {
              link: extLink("https://bugs.rockylinux.org"),
            })}
          </p>
        </section>
    ),
    section_5: (f) => (
      /* vunora-anchor: div[0]/div[0]/section[3] */
      <section className="mt-12">
          <h2 className="text-2xl font-bold font-display tracking-tight">
            {f.process_title_1 ?? t("process.title")}
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-6 leading-7">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
    ),
    section_6: (f) => (
      /* vunora-anchor: div[0]/div[0]/section[4] */
      <section className="mt-12">
          <h2 className="text-2xl font-bold font-display tracking-tight">
            {f.related_title_1 ?? t("related.title")}
          </h2>
          <ul className="mt-4 space-y-4">
            {relatedLinks.map((item) => (
              <li key={item.href}>
                <SmartLink href={item.href}>{item.title}</SmartLink>
                <p className="mt-1 leading-7">{item.description}</p>
              </li>
            ))}
          </ul>
        </section>
    ),
    section_7: (f) => (
      /* vunora-anchor: div[0]/div[0]/section[5] */
      <section className="mt-12">
          <h2 className="text-2xl font-bold font-display tracking-tight">
            {f.acknowledgements_title_1 ?? t("acknowledgements.title")}
          </h2>
          <p className="mt-4 leading-7">{f.acknowledgements_description_1 ?? t("acknowledgements.description")}</p>
          {credits.length === 0 ? (
            <p className="mt-6 leading-7">{f.acknowledgements_empty_1 ?? t("acknowledgements.empty")}</p>
          ) : (
            <ul className="mt-6 space-y-6">
              {credits.map((credit) => (
                <li
                  key={`${credit.name}-${credit.date}`}
                  className="rounded-xl border p-4 sm:p-6"
                >
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
                    <span className="font-semibold">{credit.name}</span>
                    {credit.org ? (
                      <span className="text-sm">
                        {credit.href ? (
                          <a
                            href={credit.href}
                            target="_blank"
                            rel="noreferrer"
                            className={LINK_CLASS}
                          >
                            {credit.org}
                          </a>
                        ) : (
                          credit.org
                        )}
                      </span>
                    ) : null}
                    {credit.cve ? (
                      <Badge variant="secondary">{credit.cve}</Badge>
                    ) : null}
                  </div>
                  <p className="mt-2 leading-7">{credit.description}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 text-sm">
                    <time dateTime={credit.date}>{credit.date}</time>
                    {credit.advisory ? (
                      <SmartLink href={credit.advisory}>
                        {f.acknowledgements_advisory_label_1 ?? t("acknowledgements.advisoryLabel")}
                      </SmartLink>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
    ),
  }
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['section', 'section_2', 'section_3', 'section_4', 'section_5', 'section_6', 'section_7']} />
      </div>
    </div>
  );
};

export default SecurityPage;
