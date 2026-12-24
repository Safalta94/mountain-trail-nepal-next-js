import { cacheLife } from "next/cache";
import Link from "next/link";
import { CmsImage } from "@/components/ui/cms-image";
import ChatLinks from "@/modules/shared/site-header/chat-links";
import HeaderDesktop from "@/modules/shared/site-header/header-desktop";
import HeaderMobile from "@/modules/shared/site-header/header-mobile";
import { StickyHeaderShell } from "@/modules/shared/site-header/sticky-header-shell";
import {
  getHeaderData,
  getHeaderMenus,
  getViberHref,
  getWhatsappHref,
  mapHeaderMenu,
} from "@/lib/api/header";
import { getCmsHref } from "@/lib/cms-routes";
import { getLink } from "@/lib/utils";
import { MegaMenuCloser } from "@/modules/shared/site-header/mega-menu-closer";
import { Suspense } from "react";

// Static: dropdown column width, wide enough for the longest CMS menu title.
const MENU_COL_WIDTH = 250;

export async function SiteHeader() {
  "use cache";
  cacheLife("minutes");

  const [header, menus] = await Promise.all([
    getHeaderData(),
    getHeaderMenus(),
  ]);
  const items = mapHeaderMenu(menus).map((item) => ({
    ...item,
    menuColWidth: MENU_COL_WIDTH,
  }));
  const logo = header?.header_logo || null;
  const whatsappHref = getWhatsappHref(header?.whatsapp_number ?? "");
  const viberHref = getViberHref(header?.viber_number ?? "");
  const exploreHref = getCmsHref(
    getLink(header?.["explore-experiences"] ?? "", "/experiences"),
  );

  const logoLink = (
    // Static: the CMS logo has no alt text, so the link carries the name.
    <Link
      href="/"
      className="block shrink-0"
      aria-label="Mountain Trail Nepal home"
    >
      <CmsImage
        src={logo?.url}
        alt={logo?.alt ?? ""}
        width={115}
        height={79}
        priority
        className="h-auto w-20 md:w-24 lg:w-[115px]"
      />
    </Link>
  );

  const chat = <ChatLinks whatsappHref={whatsappHref} viberHref={viberHref} />;

  return (
    <StickyHeaderShell>
      <Suspense fallback={null}>
        <MegaMenuCloser />
      </Suspense>
      <HeaderDesktop
        items={items}
        logo={logoLink}
        chat={chat}
        exploreHref={exploreHref}
      />
      <HeaderMobile
        items={items}
        logo={logoLink}
        chat={chat}
        exploreHref={exploreHref}
      />
    </StickyHeaderShell>
  );
}
