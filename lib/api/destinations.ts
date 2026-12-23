import { cacheLife } from "next/cache";
import { fetchJson } from "./client";
import { API_ENDPOINTS } from "./endpoints";
import type { HandpickedTrip } from "./homepage";

type WpDestination = {
  id: number;
  name: string;
  slug: string;
  description: string;
};

export type Destination = HandpickedTrip & { href: string };

export const DESTINATION_IMAGES: Record<string, string> = {
  chandragiri: "/images/favorites/chandragiri.jpg",
  hattiban: "/images/favorites/hattiban.jpg",
  kathmandu: "/images/journeys/kathmandu.jpg",
  nagarkot: "/images/favorites/nagarkot.jpg",
  phulchowki: "/images/favorites/phulchowki.jpg",
  pokhara: "/images/journeys/pokhara.jpg",
  shivapuri: "/images/favorites/shivapuri.jpg",
};
export const FALLBACK_DESTINATION_IMAGE = "/images/banner.jpg";

export async function getDestinationTerms(): Promise<WpDestination[]> {
  "use cache";
  cacheLife("minutes");

  return fetchJson<WpDestination[]>(API_ENDPOINTS.destinations);
}

export async function getAllDestinations(): Promise<Destination[]> {
  const terms = await getDestinationTerms();

  return terms.map((term) => ({
    title: term.name,
    slug: term.slug,
    href: `/${term.slug}`,
    excerpt: term.description || undefined,
    featured_image: DESTINATION_IMAGES[term.slug] || FALLBACK_DESTINATION_IMAGE,
    trip_levels: false,
  }));
}
