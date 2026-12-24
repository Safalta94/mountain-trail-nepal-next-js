import { API_BASE_URL } from "@/lib/config";

const CMS_ORIGIN = new URL(API_BASE_URL).origin;

// Static: CMS page slugs that live at a different path on this site.
const ROUTE_BY_SLUG: Record<string, string> = {
  home: "/",
  services: "/experiences",
  "all-experiences": "/experiences",
  "our-story": "/about-us/our-story",
  "our-team": "/team",
  reviews: "/traveler-reviews",
  faqs: "/faq",
  "contact-us": "/contact",
};

export function getCmsHref(slugOrPath: string) {
  const path = slugOrPath.replace(CMS_ORIGIN, "");
  if (/^https?:/.test(path)) return path;

  const slug = path.replace(/^\/+|\/+$/g, "");
  return ROUTE_BY_SLUG[slug] ?? `/${slug}`;
}
