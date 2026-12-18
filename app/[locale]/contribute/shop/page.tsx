import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";
import SmartLink from "@/components/SmartLink";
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
    title: "Shop - Rocky Linux",
    description:
      "Purchase official Rocky Linux merchandise! All vendors ship globally.",
    alternates: alternatesForPath(locale, "/contribute/shop"),
  };
}


type Props = {
  params: Promise<{ locale: string }>;
};

const ShopPage = async ({ params }: Props) => {
  const { data: cmsPage } = await fetchPage("shop", vunoraLocale((await params).locale), ((await cookies()).get('vunora_visitor_id') ?? (await cookies()).get('supercms_visitor_id'))?.value);
  const f = readFields(cmsPage);
  const vendors = [
  {
    name: (f.text_1 ?? 'Muckles\' U!'),
    role: (f.text_2 ?? 'Ships worldwide, based in US'),
    imageUrl: "/images/shop/muckles-u.png",
    link: "https://rockylinuxmerch.com/",
  },
  {
    name: (f.text_3 ?? 'HELLOTUX'),
    role: (f.text_4 ?? 'Ships worldwide, based in EU'),
    imageUrl: "/images/shop/hellotux.png",
    link: "https://www.hellotux.com/rocky-linux",
  },
  {
    name: (f.text_5 ?? 'FreeWear'),
    role: (f.text_6 ?? 'Ships worldwide, based in EU'),
    imageUrl: "/images/shop/freewear.png",
    link: "https://www.freewear.org/RockyLinux",
  },
];
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("shop");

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
        </div>
      </div>
    ),
    section_2: (f) => (
      /* vunora-anchor: fragment[0]/div[1] */
      <div className="border-t">
        <div className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <ul
              role="list"
              className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3"
            >
              {vendors.map((vendor) => (
                <li key={vendor.name}>
                  <SmartLink
                    href={vendor.link}
                    className=""
                  >
                    <Image
                      className="w-full rounded-2xl object-fit"
                      src={vendor.imageUrl}
                      alt={vendor.name}
                      height={1000}
                      width={1000}
                    />
                    <h3 className="mt-6 text-lg font-bold leading-8 tracking-tight font-display">
                      {vendor.name}
                    </h3>
                    <p className="text-base leading-7">{vendor.role}</p>
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    ),
  }
  return (
    <>
      <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['section', 'section_2']} />
    </>
  );
};

export default ShopPage;
