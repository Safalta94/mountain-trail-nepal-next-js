import { cacheLife } from "next/cache";
import { fetchJson } from "./client";
import { API_ENDPOINTS } from "./endpoints";
import {
  DESTINATION_IMAGES,
  FALLBACK_DESTINATION_IMAGE,
  getDestinationTerms,
} from "./destinations";
import { mapTrip, type Experience, type WpTrip } from "./experiences";

export type SingleDestination = {
  name: string;
  slug: string;
  description: string;
  image: string;
  trips: Experience[];
};

export async function getAllDestinationSlugs(): Promise<string[]> {
  // If the CMS is down, the sitemap still works without the destinations
  const terms = await getDestinationTerms().catch(() => []);
  return terms.map((term) => term.slug);
}

/** One destination with its trips. */
export async function getDestinationBySlug(
  slug: string,
): Promise<SingleDestination | null> {
  "use cache";
  cacheLife("minutes");

  const terms = await getDestinationTerms();
  const term = terms.find((item) => item.slug === slug);
  if (!term) return null;

  const trips = (
    await fetchJson<WpTrip[]>(API_ENDPOINTS.destinationTrips(term.id))
  ).map(mapTrip);

  // No photo in the API: use the static one, then the first trip's, then the banner
  const firstPhoto = trips.find((trip) => trip.featured_image)?.featured_image;

  return {
    name: term.name,
    slug: term.slug,
    description: term.description,
    image: DESTINATION_IMAGES[slug] || firstPhoto || FALLBACK_DESTINATION_IMAGE,
    trips,
  };
}
