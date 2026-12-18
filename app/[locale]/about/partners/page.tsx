import React from "react";
import partnerSponsorData from "@/data/partnersSponsors";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { alternatesForPath } from "@/lib/seo";
import { fetchPage, readFields, vunoraLocale, VunoraSections, type VunoraSectionMap } from "../../../../lib/vunora";
import { cookies } from "next/headers";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Partners - Rocky Linux",
    description:
      "Our partners provide us with the resources we need. We wouldn't be here without their help!",
    alternates: alternatesForPath(locale, "/about/partners"),
  };
}

type Props = {
  params: Promise<{ locale: string }>;
};

const PartnersPage = async ({ params }: Props) => {
  const { data: cmsPage } = await fetchPage("partners", vunoraLocale((await params).locale), ((await cookies()).get('vunora_visitor_id') ?? (await cookies()).get('supercms_visitor_id'))?.value);
  const f = readFields(cmsPage);
  const { locale } = await params;
  setRequestLocale(locale);

  const { partners } = partnerSponsorData[0];

  const sortedTierOnePartners = partners.flatMap((partner) => partner.tierOne);
  const sortedTierFourPartners = partners.flatMap(
    (partner) => partner.tierFour
  );

  const t = await getTranslations("partners");

  const sections: VunoraSectionMap = {
    section: (f) => (
      /* vunora-anchor: fragment[0]/div[0] */
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold font-display tracking-tight sm:text-4xl">
              {f.heading_1 ?? t("title")}
            </h2>
            <p className="mt-2 text-lg leading-8">{f.para_1 ?? t("description")}</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-8 border-t pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {sortedTierOnePartners.map((partner) => (
              <a
                href={partner.href}
                target="_blank"
                rel="noreferrer"
                key={partner.name}
              >
                <div className="flex flex-col overflow-hidden ml-7">
                  <div className="flex bg-card border border-muted rounded-lg items-center justify-center">
                    {partner.logo ? (
                      React.cloneElement(partner.logo, {
                        className: "h-32 p-10 object-fit pointer-events-none",
                      })
                    ) : (
                      <Image
                        alt={partner.name}
                        className="h-32 w-auto p-10 object-fit pointer-events-none"
                        height={1000}
                        src={partner.src || ""}
                        width={1000}
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between py-6">
                    <span className="flex items-center gap-x-3">
                      <p className="text-xl font-semibold">{partner.name}</p>
                      <div>
                        {partner.founding && (
                          <Badge>{f.text_1 ?? t("foundingPartner")}</Badge>
                        )}
                      </div>
                    </span>
                    <p className="mt-3 text-base line-clamp-6 hover:line-clamp-none">
                      {partner.description}
                    </p>
                  </div>
                </div>
              </a>
            ))}
            {sortedTierFourPartners.map((partner) => (
              <a
                key={partner.name}
                href={partner.href}
                target="_blank"
                rel="noreferrer"
              >
                <div className="flex flex-col overflow-hidden ml-7">
                  <div className="flex flex-1 flex-col justify-between bg-card border border-muted rounded-lg">
                    <span className="flex items-center justify-center gap-x-3">
                      <p className="text-xl font-semibold p-8">
                        {partner.name}
                      </p>
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    ),
  }
  return (
    <>
      <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['section']} />
    </>
  );
};

export default PartnersPage;
