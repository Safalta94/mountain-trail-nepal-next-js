import { API_BASE_URL, WP_API_URL } from "@/lib/config";

export const API_ENDPOINTS = {
  homepage: `${API_BASE_URL}/homepage`,
  trip: (id: number) => `${WP_API_URL}/trip/v1/trip/${id}`,
  tripIdBySlug: (slug: string) =>
    `${WP_API_URL}/wp/v2/posts?_fields=id&slug=${encodeURIComponent(slug)}`,
  tripSlugs: `${WP_API_URL}/wp/v2/posts?_fields=slug&per_page=100`,
  trips: (search: string) =>
    `${WP_API_URL}/wp/v2/posts?per_page=100&_embed=wp:featuredmedia,wp:term&search=${encodeURIComponent(search)}`,
  destinations: `${WP_API_URL}/wp/v2/destination?per_page=100&_fields=id,name,slug,description`,
  destinationTrips: (id: number) =>
    `${WP_API_URL}/wp/v2/posts?per_page=100&_embed=wp:featuredmedia,wp:term&destination=${id}`,
  service: (slug: string) =>
    `${API_BASE_URL}/service-single/${encodeURIComponent(slug)}`,
  whyChooseUs: `${API_BASE_URL}/why-choose-us`,
  ourStory: `${API_BASE_URL}/our-story`,
  ourTeam: `${API_BASE_URL}/our-team`,
  reviews: `${API_BASE_URL}/reviews`,
} as const;
