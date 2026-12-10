import { API_BASE_URL } from "@/lib/config";

export const API_ENDPOINTS = {
  header: `${API_BASE_URL}/header`,
  footer: `${API_BASE_URL}/footer`,
  homepage: `${API_BASE_URL}/homepage`,
  about: `${API_BASE_URL}/about-us`,
  team: `${API_BASE_URL}/team`,
  travelerReviews: `${API_BASE_URL}/traveler-reviews`,
  itinerary: `${API_BASE_URL}/itinerary`,
  itinerarySlug: ({ slug }: { slug: string }) =>
  `${API_BASE_URL}/itinerary/${encodeURIComponent(slug)}`,
  services: `${API_BASE_URL}/services`,
  blog: `${API_BASE_URL}/blog`,
  blogSlug: ({ slug }: { slug: string }) =>
  `${API_BASE_URL}/blog/${encodeURIComponent(slug)}`,
  faq: `${API_BASE_URL}/faq`,
  contact: `${API_BASE_URL}/contact`,
  responsibleTourism: `${API_BASE_URL}/responsible-tourism`,
} as const;