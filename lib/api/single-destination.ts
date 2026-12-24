import { cacheLife } from "next/cache";
import { formatDuration, getLink, stripParagraphs } from "@/lib/utils";
import { fetchApi, fetchJson } from "./client";
import { API_ENDPOINTS } from "./endpoints";
import {
  DESTINATION_IMAGES,
  FALLBACK_DESTINATION_IMAGE,
  getDestinationTerms,
} from "./destinations";
import { mapTrip, type WpTrip } from "./experiences";
import type { HandpickedTrip } from "./homepage";
import type { ServicePage, ServiceTrips } from "./service";

type DestinationPage = {
  page: ServicePage;
  destiantion_trips: ServiceTrips | false | null;
};

export type SingleDestination = {
  name: string;
  slug: string;
  title: string | string[];
  description: string;
  cta: { label: string; href: string };
  image: string;
  trips_title: string;
  trips_description: string;
  trips: HandpickedTrip[];
};

export async function getAllDestinationSlugs(): Promise<string[]> {
  const terms = await getDestinationTerms().catch(() => []);
  return terms.map((term) => term.slug);
}

function mapPageTrips(section: DestinationPage["destiantion_trips"]) {
  return ((section && section.trips) || []).map(
    (trip): HandpickedTrip => ({
      title: trip.title,
      slug: trip.slug,
      excerpt: trip.excerpt,
      featured_image: trip.featured_image ? trip.featured_image.url : false,
      duration: formatDuration(trip.trip_duration ?? ""),
      trip_levels:
        trip.trip_level && trip.trip_level.map((level) => ({ ...level, icon: "" })),
    }),
  );
}

// A destination can exist in WordPress without a page, or with empty fields.
// Each missing value falls back to the destination term and its trips.
export async function getDestinationBySlug(
  slug: string,
): Promise<SingleDestination | null> {
  "use cache";
  cacheLife("minutes");

  const terms = await getDestinationTerms();
  const term = terms.find((item) => item.slug === slug);
  if (!term) return null;

  const data = await fetchApi<DestinationPage>(
    API_ENDPOINTS.destination(slug),
  ).catch(() => null);
  const page = data?.page;
  const section = data?.destiantion_trips || null;

  let trips = mapPageTrips(section);
  if (!trips.length) {
    trips = (
      await fetchJson<WpTrip[]>(API_ENDPOINTS.destinationTrips(term.id))
    ).map(mapTrip);
  }

  const firstPhoto = trips.find((trip) => trip.featured_image)?.featured_image;

  return {
    name: term.name,
    slug: term.slug,
    title: page?.title || ["Discover", term.name],
    description:
      stripParagraphs(page?.content) ||
      term.description ||
      `Day hikes, wellness retreats, and cultural journeys in ${term.name}, planned by our local team.`,
    cta: {
      label: page?.button_text || "Plan My Journey",
      href: getLink(
        page?.["Click Link"]?.trim() ?? "",
        page?.button_text ? "/experiences" : "/contact",
      ),
    },
    image:
      page?.featured_image ||
      DESTINATION_IMAGES[slug] ||
      firstPhoto ||
      FALLBACK_DESTINATION_IMAGE,
    trips_title: section?.main_title || `Experiences in ${term.name}`,
    trips_description: stripParagraphs(section?.short_content),
    trips,
  };
}
