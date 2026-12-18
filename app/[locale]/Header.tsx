import { Link } from "@/i18n/navigation";

import BrandedLogo from "@/components/BrandedLogo";
import { Button } from "@/components/ui/button";

import DarkModeToggle from "./components/header/DarkModeToggle";
import DesktopNavigation from "./components/header/DesktopNavigation";
import MobileNavigation from "./components/header/MobileNavigation";

import type { NavigationMenuItems } from "./components/header/NavigationTypes";
import type { Route } from "next";
import { fetchSharedBlockServer, useSharedFields } from "../../lib/vunora";
import { getTranslations } from "next-intl/server";

export default async function Header() {
  const sb = await fetchSharedBlockServer("9b4f2e7a2007fa14");
  const f = useSharedFields(sb.data);
  const tGlobal = await getTranslations("global");
  const tHeader = await getTranslations("header");
  const tNav = await getTranslations("header.nav");

  const navigationTranslations: NavigationMenuItems = {
    newsName: tNav("newsName"),
    aboutName: tNav("aboutName"),
    communityName: tNav("communityName"),
    supportName: tNav("supportName"),
    contributeName: tNav("contributeName"),
    about: {
      about: tNav("about.about"),
      charter: tNav("about.charter"),
      partners: tNav("about.partners"),
      sponsors: tNav("about.sponsors"),
      security: tNav("about.security"),
    },
    community: {
      coc: tNav("community.coc"),
      forums: tNav("community.forums"),
      mailing: tNav("community.mailing"),
      mattermost: tNav("community.mattermost"),
      irc: tNav("community.irc"),
      calendar: tNav("community.calendar"),
    },
    support: {
      docs: tNav("support.docs"),
      submitBug: tNav("support.submitBug"),
      supportProviders: tNav("support.supportProviders"),
    },
    contribute: {
      contribute: tNav("contribute.contribute"),
      shop: tNav("contribute.shop"),
      donate: tNav("contribute.donate"),
    },
  };

  return (
    <header>
      <nav
        className="max-w-7xl mx-auto flex items-center justify-between py-6 px-2 lg:px-0"
        aria-label={f.nav_aria_label_1 ?? 'Global'}
      >
        <div className="flex lg:flex-1">
          <Link
            href={"/" as Route}
            className="-m-1.5 p-1.5"
          >
            <span className="sr-only">{tGlobal("name")}</span>
            <BrandedLogo />
          </Link>
        </div>
        <MobileNavigation
          darkModeSRText={tHeader("toggleTheme")}
          openMainMenuSRText={tNav("openMainMenu")}
          rockyLinuxSRText={tGlobal("name")}
          downloadSRText={tGlobal("download")}
          translations={navigationTranslations}
        />
        <DesktopNavigation translations={navigationTranslations} />
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <DarkModeToggle srText={tHeader("toggleTheme")} />
          <Link href="/download">
            <Button className="p-5 ml-2">{tGlobal("download")}</Button>
          </Link>
        </div>
      </nav>
    </header>
  );
}
