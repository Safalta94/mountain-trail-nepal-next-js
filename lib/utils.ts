import type { TeamMember } from "@/lib/api/meet-our-team";

export function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function getLink(link: string, fallback: string) {
  return link && link !== "#" ? link : fallback;
}

export function stripParagraphs(html: string | null | undefined) {
  return (html ?? "").replace(/<\/?p>/g, "").trim();
}

export function formatPrice(price: number) {
  return price.toLocaleString("en-US");
}

export function formatDuration(duration: string) {
  const days = Number(duration);
  if (!days) return duration;
  return `${days} ${days === 1 ? "Day" : "Days"}`;
}

export function getListItems(html: string | null) {
  return [...(html ?? "").matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map(
    (match) => match[1].trim(),
  );
}

export function getDestinationHref(name: string) {
  return `/${name.trim().toLowerCase().replace(/\s+/g, "-")}`;
}

export function getBlogHref(slug: string | undefined) {
  return slug ? `/${slug}` : "/blogs";
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function decodeHtml(text: string) {
  return text
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

// Kept out of lib/api: client components use it, and importing lib/api there
// would send the HTML sanitizer to the browser.
export function toGuide(member: TeamMember) {
  return {
    name: member.title,
    role: member.designation || undefined,
    bio: stripParagraphs(member.short_content) || undefined,
    image: member.featured_image || undefined,
  };
}
