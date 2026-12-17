/** Joins class names and skips empty ones. */
export function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/** The CMS sends "#" until a link is set; use the fallback page until then. */
export function getLink(link: string, fallback: string) {
  return link && link !== "#" ? link : fallback;
}

/** Turns CMS codes such as "&#038;" into normal characters. */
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
