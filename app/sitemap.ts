import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/config";
import { getAllItinerarySlugs } from "@/lib/api/itinerary";
import { getAllServiceSlugs } from "@/lib/api/service";
import { getAllBlogSlugs } from "@/lib/api/single-blog";
import { getAllDestinationSlugs } from "@/lib/api/single-destination";

type Entry = MetadataRoute.Sitemap[number];

const STATIC_PAGES: [string, Entry["changeFrequency"], number][] = [
  ["/", "daily", 1],
  ["/experiences", "weekly", 0.9],
  ["/blogs", "weekly", 0.6],
  ["/contact", "monthly", 0.5],
  ["/faq", "monthly", 0.5],
  ["/about-us/our-story", "monthly", 0.5],
  ["/team", "monthly", 0.4],
  ["/why-choose-us", "monthly", 0.4],
  ["/responsible-tourism", "monthly", 0.4],
  ["/traveler-reviews", "weekly", 0.4],
  ["/privacy-policy", "yearly", 0.2],
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, itineraries, posts, destinations] = await Promise.all([
    getAllServiceSlugs(),
    getAllItinerarySlugs(),
    getAllBlogSlugs(),
    getAllDestinationSlugs(),
  ]);

  const page = (
    path: string,
    changeFrequency: Entry["changeFrequency"],
    priority: number,
  ): Entry => ({ url: `${BASE_URL}${path}`, changeFrequency, priority });

  return [
    ...STATIC_PAGES.map(([path, frequency, priority]) =>
      page(path, frequency, priority),
    ),
    ...services.map((slug) => page(`/${slug}`, "weekly", 0.8)),
    ...itineraries.map((slug) => page(`/${slug}`, "weekly", 0.7)),
    ...destinations.map((slug) => page(`/${slug}`, "weekly", 0.7)),
    ...posts.map((slug) => page(`/${slug}`, "monthly", 0.5)),
  ];
}
