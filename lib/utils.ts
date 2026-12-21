/** Joins class names and skips empty ones. */
export function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/** The CMS sends "#" until a link is set; use the fallback page until then. */
export function getLink(link: string, fallback: string) {
  return link && link !== "#" ? link : fallback;
}

/** 1110 -> "1,110" */
export function formatPrice(price: number) {
  return price.toLocaleString("en-US");
}

/** Turns CMS codes such as "&#038;" into normal characters (for alt and aria-label text). */
export function decodeHtml(text: string) {
  return text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&amp;/g, "&");
}

/** Turns a CMS "<ul><li>...</li></ul>" into an array of items. */
export function getListItems(html: string | null) {
  return [...(html ?? "").matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map(
    (match) => match[1].trim(),
  );
}

/** The URL of a destination page, from its name (e.g. "Shivapuri"). */
export function getDestinationHref(name: string) {
  return `/${name.trim().toLowerCase().replace(/\s+/g, "-")}`;
}
