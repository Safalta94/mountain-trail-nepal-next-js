import { cacheLife } from "next/cache";
import { fetchApi, fetchJson } from "./client";
import { API_ENDPOINTS } from "./endpoints";

export type ItineraryFacts = {
  duration: string | null;
  route: string | null;
  accommodations: string | null;
  meals: string | null;
  activity: string | null;
  difficulty: string | null;
};

export type ItineraryPricing = {
  trip_price: string | null;
  discount_percent: string | null;
  group_prices: { no_of_person: string; group_price: string }[];
};

export type ItineraryDays = {
  details: {
    day: string;
    title: string;
    short_content: string;
    meals: string;
    accommodations: string;
  }[];
  map_image: string | null;
};

export type ItineraryGear = {
  short_content: string | null;
  details: {
    gear: {
      id: number;
      title: string;
      content: string;
      featured_image: string | null;
    };
    short_description: string;
  }[];
};

export type ItineraryFaq = {
  id: number;
  title: string;
  content: string;
};

export type ItineraryExtraDetails = {
  expert_image: string | null;
  expert_name: string | null;
  expert_designation: string | null;
  expert_phone: string | null;
  travel_with_us: { icon: string; title: string }[];
};

export type Itinerary = {
  title: string;
  content: string;
  featured_image: string | null;
  banner: {
    mini_title: string | null;
    short_description: string | null;
    images: string[];
  };
  trip_facts: ItineraryFacts;
  pricing: ItineraryPricing;
  highlights: string | null;
  itinerary: ItineraryDays;
  includes: string | null;
  excludes: string | null;
  gear_and_equipment: ItineraryGear;
  additional_information: string | null;
  faqs: ItineraryFaq[];
  itinerary_extra_details: ItineraryExtraDetails | null;
};

export async function getItineraryBySlug(
  slug: string,
): Promise<Itinerary | null> {
  "use cache";
  cacheLife("minutes");

  // The trip endpoint needs an ID, so find it from the slug first
  const [post] = await fetchJson<{ id: number }[]>(
    API_ENDPOINTS.tripIdBySlug(slug),
  );

  return post ? fetchApi<Itinerary>(API_ENDPOINTS.trip(post.id)) : null;
}

export async function getAllItinerarySlugs(): Promise<string[]> {
  "use cache";
  cacheLife("minutes");

  // If the CMS is down, the sitemap still works without the trips
  const posts = await fetchJson<{ slug: string }[]>(
    API_ENDPOINTS.tripSlugs,
  ).catch(() => []);

  return posts.map((post) => post.slug);
}
