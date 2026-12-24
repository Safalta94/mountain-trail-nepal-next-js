import { cacheLife } from "next/cache";
import {
  getAllItinerarySlugs,
  getItineraryBySlug,
  type Itinerary,
} from "./itinerary";
import { getAllServiceSlugs, getServiceBySlug, type Service } from "./service";
import {
  getAllDestinationSlugs,
  getDestinationBySlug,
  type SingleDestination,
} from "./single-destination";
import { getAllBlogSlugs, getBlogBySlug, type Blog } from "./single-blog";

type SlugContent =
  | { type: "service"; data: Service }
  | { type: "experience"; data: Itinerary }
  | { type: "destination"; data: SingleDestination }
  | { type: "blog"; data: Blog };

type SlugType = SlugContent["type"];

const SLUG_TYPES: SlugType[] = ["service", "experience", "destination", "blog"];

async function getSlugTypes(): Promise<Record<string, SlugType[]>> {
  "use cache";
  cacheLife("minutes");

  const lists = await Promise.all([
    getAllServiceSlugs(),
    getAllItinerarySlugs(),
    getAllDestinationSlugs(),
    getAllBlogSlugs(),
  ]);

  const slugTypes: Record<string, SlugType[]> = {};
  lists.forEach((slugs, i) => {
    for (const slug of slugs) (slugTypes[slug] ??= []).push(SLUG_TYPES[i]);
  });

  for (const [slug, types] of Object.entries(slugTypes)) {
    if (types.length > 1) {
      console.warn(
        `Slug "/${slug}" is used by: ${types.join(", ")}. Only the ${types[0]} can be opened; rename the others in WordPress.`,
      );
    }
  }

  return slugTypes;
}

async function getContent(
  type: SlugType,
  slug: string,
): Promise<SlugContent | null> {
  if (type === "service") {
    const data = await getServiceBySlug(slug);
    return data && { type, data };
  }

  if (type === "experience") {
    const data = await getItineraryBySlug(slug);
    return data && { type, data };
  }

  if (type === "destination") {
    const data = await getDestinationBySlug(slug);
    return data && { type, data };
  }

  const data = await getBlogBySlug(slug);
  return data && { type, data };
}

export async function resolveSlug(slug: string): Promise<SlugContent | null> {
  const slugTypes = await getSlugTypes().catch(() => null);
  const knownType = slugTypes?.[slug]?.[0];
  if (knownType) return getContent(knownType, slug);

  const errors: unknown[] = [];

  for (const type of SLUG_TYPES) {
    try {
      const content = await getContent(type, slug);
      if (content) return content;
    } catch (error) {
      errors.push(error);
    }
  }

  // Part of WordPress didn't answer, so the page may exist: show the error
  // page instead of "Page Not Found".
  if (errors.length) throw errors[0];

  return null;
}
