
import FeaturesList from "./components/FeaturesList";
import Feature from "./components/Feature";

import { MixIcon, RocketIcon, PaperPlaneIcon } from "@radix-ui/react-icons";
import { fetchPage, readFields, vunoraLocale } from "../../lib/vunora";
import { getLocale, getTranslations } from "next-intl/server";

const featureIconClassNames = "h-5 w-5 flex-none text-primary";

const FeatureOne = async () => {
  const { data: cmsPage } = await fetchPage("home", vunoraLocale(await getLocale()));
  const f = readFields(cmsPage);
  const t = await getTranslations("home.features");

  return (
    <section
      aria-labelledby="features-title"
      className="py-12 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-2 lg:px-0">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2
            id="features-title"
            className="text-base font-semibold leading-7 text-primary font-display uppercase"
          >
            {f.feature_one_heading_1 ?? t("subText")}
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl font-display">
            {f.feature_one_para_1 ?? t("title")}
          </p>
          <p className="mt-6 text-lg leading-8">{f.feature_one_para_2 ?? t("description")}</p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <FeaturesList>
            <Feature description={f.feature_one_production_ready_description_1 ?? t("productionReady.description")}>
              <MixIcon
                className={featureIconClassNames}
                aria-hidden="true"
              />
              {f.feature_one_production_ready_name_1 ?? t("productionReady.name")}
            </Feature>
            <Feature description={f.feature_one_community_supported_description_1 ?? t("communitySupported.description")}>
              <RocketIcon
                className={featureIconClassNames}
                aria-hidden="true"
              />
              {f.feature_one_community_supported_name_1 ?? t("communitySupported.name")}
            </Feature>
            <Feature description={f.feature_one_easy_migration_description_1 ?? t("easyMigration.description")}>
              <PaperPlaneIcon
                className={featureIconClassNames}
                aria-hidden="true"
              />
              {f.feature_one_easy_migration_name_1 ?? t("easyMigration.name")}
            </Feature>
          </FeaturesList>
        </div>
      </div>
    </section>
  );
};

export default FeatureOne;
