import { fetchPage, readFields, vunoraLocale } from "../../../../lib/vunora";
import { getLocale, getTranslations } from "next-intl/server";

const GetInvolved = async () => {
  const { data: cmsPage } = await fetchPage("download", vunoraLocale(await getLocale()));
  const f = readFields(cmsPage);
  const t = await getTranslations("download");

  return (
    <div>
      <h2 className="text-xl font-bold font-display tracking-tight sm:text-2xl">
        {f.get_involved_get_involved_title_1 ?? t("getInvolved.title")}
      </h2>
      <p className="mt-2 text-base">{f.get_involved_get_involved_text_1 ?? t("getInvolved.text")}</p>
    </div>
  );
};

export default GetInvolved;
