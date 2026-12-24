import { API_BASE_URL, WP_API_URL } from "@/lib/config";

export const API_ENDPOINTS = {
  homepage: `${API_BASE_URL}/homepage`,
  header: `${API_BASE_URL}/header`,
  menus: `${API_BASE_URL}/menus`,
  footer: `${API_BASE_URL}/footer`,
  trip: (id: number) => `${WP_API_URL}/trip/v1/trip/${id}`,
  tripIdBySlug: (slug: string) =>
    `${WP_API_URL}/wp/v2/posts?_fields=id&slug=${encodeURIComponent(slug)}`,
  tripSlugs: `${WP_API_URL}/wp/v2/posts?_fields=slug&per_page=100`,
  trips: (search: string) =>
    `${WP_API_URL}/wp/v2/posts?per_page=100&_embed=wp:featuredmedia,wp:term&search=${encodeURIComponent(search)}`,
  allExperiences: `${API_BASE_URL}/all-experiences`,
  destinations: `${WP_API_URL}/wp/v2/destination?per_page=100&_fields=id,name,slug,description`,
  destination: (slug: string) =>
    `${API_BASE_URL}/destination-single/${encodeURIComponent(slug)}`,
  destinationTrips: (id: number) =>
    `${WP_API_URL}/wp/v2/posts?per_page=100&_embed=wp:featuredmedia,wp:term&destination=${id}`,
  service: (slug: string) =>
    `${API_BASE_URL}/service-single/${encodeURIComponent(slug)}`,
  serviceSlugs: `${WP_API_URL}/wp/v2/service?_fields=slug&per_page=100`,
  whyChooseUs: `${API_BASE_URL}/why-choose-us`,
  ourStory: `${API_BASE_URL}/our-story`,
  ourTeam: `${API_BASE_URL}/our-team`,
  reviews: `${API_BASE_URL}/reviews`,
  faqs: `${API_BASE_URL}/faqs`,
  blogs: `${API_BASE_URL}/blogs`,
  blog: (id: number) => `${WP_API_URL}/blog/v1/blog/${id}`,
  blogIdBySlug: (slug: string) =>
    `${WP_API_URL}/wp/v2/blog?_fields=id&slug=${encodeURIComponent(slug)}`,
  blogCategories: (ids: number[]) =>
    `${WP_API_URL}/wp/v2/blog?_embed=wp:term&_fields=id,_links,_embedded&per_page=100&include=${ids.join(",")}`,
  blogSlugs: `${WP_API_URL}/wp/v2/blog?_fields=id,slug&per_page=100`,
  responsibleTourism: `${API_BASE_URL}/responsible-tourism`,
  contactUs: `${API_BASE_URL}/contact-us`,
  page: (slug: string) =>
    `${WP_API_URL}/wp/v2/pages?_fields=title,content&slug=${encodeURIComponent(slug)}`,
} as const;
