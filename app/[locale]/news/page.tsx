import type { Metadata, Route } from "next";

import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { format } from "date-fns";

import { getSortedPostsData } from "@/lib/news";
import { alternatesForPath } from "@/lib/seo";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { fetchPage, readFields, vunoraLocale, VunoraSections, type VunoraSectionMap } from "../../../lib/vunora";
import { cookies } from "next/headers";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("news");
  const title = t("title");
  const description = t("description");

  return {
    title: `${title} - Rocky Linux`,
    description,
    openGraph: {
      title,
      description,
      url: "https://rockylinux.org/news",
      siteName: "Rocky Linux",
      locale: "en_US",
      type: "website",
    },
    alternates: alternatesForPath(locale, "/news"),
  };
}

type Props = {
  params: Promise<{ locale: string }>;
};

const NewsPage = async ({ params }: Props) => {
  const { data: cmsPage } = await fetchPage("news", vunoraLocale((await params).locale), ((await cookies()).get('vunora_visitor_id') ?? (await cookies()).get('supercms_visitor_id'))?.value);
  const f = readFields(cmsPage);
  const { locale } = await params;
  setRequestLocale(locale);

  const posts = await getSortedPostsData();
  const t = await getTranslations("news");

  const sections: VunoraSectionMap = {
    section: (f) => (
      /* vunora-anchor: div[0]/div[0] */
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold font-display tracking-tight sm:text-4xl">
            {f.heading_1 ?? t("title")}
          </h2>
          <p className="mt-2 text-lg leading-8">{f.para_1 ?? t("description")}</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-8 border-t pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/news/${post.slug}` as Route}
            >
              <Card key={post.slug}>
                <CardHeader>
                  <CardTitle className="font-display font-bold truncate">
                    {post.title}
                  </CardTitle>
                  <CardDescription>
                    {format(new Date(post.date), "MMMM d, yyyy")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="group relative">
                    <p className="line-clamp-3 text-sm leading-6">
                      {post.excerpt}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    ),
  }
  return (
    <div className="py-24 sm:py-32">
      <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['section']} />
    </div>
  );
};

export default NewsPage;
