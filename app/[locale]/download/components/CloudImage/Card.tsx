import React from "react";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTrigger,
} from "@/components/ui/drawer";

import { QuestionMarkCircledIcon } from "@radix-ui/react-icons";
import { Tabs } from "@/components/ui/tabs";
import VersionPicker from "./VersionPicker";
import SmartLink from "@/components/SmartLink";

import { CloudImage, Columns } from "./Table/Columns";
import { DataTable } from "./Table/DataTable";
import cloudImages from "@/data/cloud-images.json";
import { cn } from "@/lib/utils";
import { fetchPageClient, useFields, readVunoraVisitorId, vunoraLocale } from "../../../../../lib/vunora";
import { useLocale } from "next-intl";

interface DownloadOption {
  label: string;
  link: string;
}

interface Links {
  name: string;
  link: string;
}

interface TooltipText {
  text: string;
}

interface VersionItem {
  versionName: string;
  versionId: string;
  currentVersion: string;
  plannedEol: string;
  downloadOptions: DownloadOption[];
  links: Links[];
}

interface CloudImageCardProps {
  title: string;
  titleTooltip: boolean;
  titleTooltipText?: TooltipText[];
  titleTooltipButtonLabel: string;
  titleTooltipButtonLink: string;
  versions: VersionItem[];
}

function getData(): CloudImage[] {
  return cloudImages;
}

const CloudImageCard: React.FC<CloudImageCardProps> = ({
  title,
  titleTooltip,
  titleTooltipText,
  titleTooltipButtonLabel,
  titleTooltipButtonLink,
  versions,
}) => {
  const { data: cmsPage } = fetchPageClient("download", { locale: vunoraLocale(useLocale()), visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
  const data = getData();

  const t = useTranslations("download");
  const tGlobal = useTranslations("global");

  const hasCloudImages =
    versions.length > 0 &&
    versions[0].downloadOptions.length > 0 &&
    versions[0].links.length > 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {titleTooltip ? (
            <HoverCard>
              <div className="flex gap-2 items-center">
                <span className="text-xl sm:text-2xl font-display font-bold">
                  {title}
                </span>
                <HoverCardTrigger className="text-muted-foreground">
                  <QuestionMarkCircledIcon />
                </HoverCardTrigger>
              </div>
              <HoverCardContent>
                {titleTooltipText?.map((line, index) => (
                  <p
                    key={index}
                    className="font-normal font-sans py-2"
                  >
                    {line.text}
                  </p>
                ))}
                <a href={titleTooltipButtonLink}>
                  <Button className="mt-2">{titleTooltipButtonLabel}</Button>
                </a>
              </HoverCardContent>
            </HoverCard>
          ) : (
            <div className="flex gap-2 items-center">
              <span className="text-xl sm:text-2xl font-display font-bold">
                {title}
              </span>
            </div>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className={cn(!hasCloudImages ? "sm:!pt-0" : "")}>
        {hasCloudImages && (
          <>
            <h3 className="text-lg font-display font-bold">
              {f.card_cards_cloud_images_generic_cloud_1 ?? t("cards.cloudImages.genericCloud")}
            </h3>
            <Tabs defaultValue="rocky-10">
              <VersionPicker versions={versions} />
            </Tabs>
            <hr className="my-8" />
          </>
        )}
        <div className={cn(hasCloudImages ? "mt-8" : "")}>
          <h3 className="text-lg font-display font-bold mb-4">
            {f.card_cards_cloud_images_cloud_providers_title_1 ?? t("cards.cloudImages.cloudProviders.title")}
          </h3>

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
            <Drawer>
              <DrawerTrigger className="w-full sm:w-auto">
                <span
                  className={
                    buttonVariants({ variant: "default" }) + " w-full sm:w-auto"
                  }
                >
                  {f.card_cards_cloud_images_cloud_providers_aws_name_1 ?? t("cards.cloudImages.cloudProviders.aws.name")}
                </span>
              </DrawerTrigger>
              <DrawerContent className="px-10 pb-10 max-w-7xl mx-auto">
                <DrawerHeader className="flex items-center justify-between">
                  <p className="font-display font-bold text-xl">
                    {f.card_cards_cloud_images_cloud_providers_aws_drawer_title_1 ?? t("cards.cloudImages.cloudProviders.aws.drawerTitle")}
                  </p>
                  <DrawerClose>
                    <Button variant="outline">{f.card_button_label_1 ?? tGlobal("close")}</Button>
                  </DrawerClose>
                </DrawerHeader>
                <DataTable
                  columns={Columns}
                  data={data}
                />
              </DrawerContent>
            </Drawer>
            <SmartLink
              href="https://console.cloud.google.com/marketplace/browse?filter=partner:Rocky%20Linux"
              className="w-full sm:w-auto"
            >
              <Button className="w-full sm:w-auto">
                {f.card_cards_cloud_images_cloud_providers_google_cloud_1 ?? t("cards.cloudImages.cloudProviders.googleCloud")}
              </Button>
            </SmartLink>
            <SmartLink
              href="https://azuremarketplace.microsoft.com/en-us/marketplace/apps/resf.rockylinux-x86_64"
              className="w-full sm:w-auto"
            >
              <Button className="w-full sm:w-auto">
                {f.card_cards_cloud_images_cloud_providers_azure_1 ?? t("cards.cloudImages.cloudProviders.azure")}
              </Button>
            </SmartLink>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CloudImageCard;
