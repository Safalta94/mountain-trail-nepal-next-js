import { getCmsHref } from "@/lib/cms-routes";
import type { NavItem } from "@/lib/types/navigation";
import { decodeHtml } from "@/lib/utils";
import { fetchApi } from "./client";
import { API_ENDPOINTS } from "./endpoints";

type HeaderMenuPage = {
  id: number;
  title: string;
  slug: string;
};

type HeaderMenu = {
  title: string;
  link: string;
  selected_menu: HeaderMenuPage | false | null;
  submenus: { title: string; menus: HeaderMenuPage[] | false }[] | false;
};

type HeaderData = {
  header_logo: { id: number; url: string; alt: string } | false;
  whatsapp_number: string;
  viber_number: string;
  "explore-experiences": string;
};

export async function getHeaderData(): Promise<HeaderData | null> {
  return fetchApi<HeaderData>(API_ENDPOINTS.header).catch(() => null);
}

export async function getHeaderMenus(): Promise<HeaderMenu[]> {
  const data = await fetchApi<{ menus: HeaderMenu[] | false }>(
    API_ENDPOINTS.menus,
  ).catch(() => null);

  return data?.menus || [];
}

// WordPress adds a number to a page slug that is already taken
// ("chandragiri-2"); on this site the page is at "/chandragiri".
function getPageHref(page: HeaderMenuPage) {
  return getCmsHref(page.slug.replace(/-\d+$/, ""));
}

function getMenuHref({ link, selected_menu }: HeaderMenu) {
  if (selected_menu) return getPageHref(selected_menu);
  return link && link !== "#" ? getCmsHref(link) : "#";
}

export function mapHeaderMenu(menus: HeaderMenu[]): NavItem[] {
  return menus.map((menu) => ({
    label: decodeHtml(menu.title),
    href: getMenuHref(menu),
    children: (menu.submenus || []).flatMap((column) =>
      (column.menus || []).map((page) => ({
        group: decodeHtml(column.title),
        label: decodeHtml(page.title),
        href: getPageHref(page),
      })),
    ),
  }));
}

export function getWhatsappHref(number: string): string | null {
  const digits = number.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : null;
}

export function getViberHref(number: string): string | null {
  const digits = number.replace(/\D/g, "");
  return digits ? `viber://chat?number=%2B${digits}` : null;
}
