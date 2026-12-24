import { getCmsHref } from "@/lib/cms-routes";
import { decodeHtml } from "@/lib/utils";
import type { NavItem } from "@/lib/types/navigation";
import { fetchApi } from "./client";
import { API_ENDPOINTS } from "./endpoints";

type FooterMenuItem = {
  title: string;
  slug: string;
};

type FooterMenuKey =
  | "explore"
  | "experiences"
  | "about_us"
  | "support"
  | "lower_menu";

export type FooterSocial = {
  facebook: string;
  instagram: string;
  youtube: string;
  x_twiiter: string;
};

type FooterData = {
  footer_logo: { id: number; url: string; alt: string } | false;
  copywrite_date: string;
  genesis_url: string;
  social?: FooterSocial;
  "footer-menu": Partial<Record<FooterMenuKey, FooterMenuItem[]>>;
};

export async function getFooterData(): Promise<FooterData | null> {
  return fetchApi<FooterData>(API_ENDPOINTS.footer).catch(() => null);
}

export function mapFooterMenu(menu: FooterMenuItem[] | undefined): NavItem[] {
  return (menu ?? []).map(({ title, slug }) => ({
    label: decodeHtml(title),
    href: getCmsHref(slug),
  }));
}
