import { cacheLife } from "next/cache";
import { fetchJson } from "./client";
import { API_ENDPOINTS } from "./endpoints";
import type { HandpickedTrip } from "./homepage";

/** A trip as WordPress sends it. */
export type WpTrip = {
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  _embedded: {
    "wp:featuredmedia"?: { source_url: string }[];
    "wp:term": { taxonomy: string; name: string; slug: string }[][];
  };
};

export type Experience = HandpickedTrip & { types: string[] };

/** Turns a WordPress trip into card data. Also used by the destination page. */
export function mapTrip(trip: WpTrip): Experience {
  const terms = trip._embedded["wp:term"].flat();
  const level = terms.find((term) => term.taxonomy === "trip-level");
  const types = terms.filter((term) => term.taxonomy === "service");

  // Missing in the API: duration, so the card doesn't show it
  return {
    title: trip.title.rendered,
    slug: trip.slug,
    excerpt: trip.excerpt.rendered.replace(/<\/?p>/g, ""),
    featured_image: trip._embedded["wp:featuredmedia"]?.[0].source_url ?? false,
    trip_levels: level ? [{ name: level.name, slug: level.slug, icon: "" }] : false,
    types: types.map((type) => type.name),
  };
}

/** All trips, or only those that match the search text. */
export async function getAllExperiences(search: string): Promise<Experience[]> {
  "use cache";
  cacheLife("minutes");

  const trips = await fetchJson<WpTrip[]>(API_ENDPOINTS.trips(search));

  return trips.map(mapTrip);
}
