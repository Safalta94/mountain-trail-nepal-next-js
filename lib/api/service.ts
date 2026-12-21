import { cacheLife } from "next/cache";
import { fetchApi } from "./client";
import { API_ENDPOINTS } from "./endpoints";
import type { HomepageCta } from "./homepage";

export type ServiceHero = {
  title: string | string[];
  description?: string;
  cta: HomepageCta;
  image: string;
  image_alt: string;
};

export type ServiceGuides = {
  title: string | string[];
  description: string;
  items: {
    name: string;
    role?: string;
    bio?: string;
    image?: string;
  }[];
};

export type ServicePage = {
  id: number;
  title: string;
  button_text: string | null;
  "Click Link": string | null;
  content: string;
  featured_image: string | false | null;
};

export type ServiceInfo = {
  id: number;
  name: string;
  slug: string;
};

export type ServiceImage = {
  id: number;
  url: string;
  alt: string;
};

export type ServiceAbout = {
  image: ServiceImage | false | null;
  main_title: string;
  short_content: string;
};

/** Taxonomy term returned by WordPress (level, activity, destination) */
export type ServiceTerm = {
  id: number;
  name: string;
  slug: string;
};

export type ServiceTripItem = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  featured_image: ServiceImage | false | null;
  trip_duration: string; // can be "" when empty
  trip_level: ServiceTerm[] | false;
  price: number | string | null; // API sends "" when empty
  trip_activities?: ServiceTerm[] | false | null;
};

export type ServiceTrips = {
  main_title: string;
  short_content: string;
  trips: ServiceTripItem[] | false;
};

export type ServiceActivityItem = {
  image: string | false | null;
  title: string;
  short_content: string;
};

export type ServiceActivities = {
  main_title: string;
  short_content: string;
  items: ServiceActivityItem[] | false;
};

export type ServiceExpert = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  team_designation?: string | null;
  featured_image: string | ServiceImage | false | null;
};

export type ServiceExperts = {
  main_title: string;
  short_content: string;
  team: ServiceExpert[] | false;
};

export type Service = {
  page: ServicePage;
  service: ServiceInfo;
  about_service: ServiceAbout | false | null;
  service_trips: ServiceTrips | false | null;
  activities: ServiceActivities | false | null;
  experts: ServiceExperts | false | null;
};

// Static Version: not in the API (used for routing and the sitemap)
const SERVICE_SLUGS = [
  "day-hikes-nature-walks",
  "nature-cultural-experiences",
  "wellness-treks-journeys",
  "weekend-wellness-retreats",
  "yoga-meditation-spirituality",
  "ayurveda-sound-healing",
];

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  "use cache";
  cacheLife("minutes");

  const data = await fetchApi<Service>(API_ENDPOINTS.service(slug)).catch(
    () => null,
  );

  // The CMS can answer "success" with a page but no service term (service: null):
  // treat that as no service so the slug falls through to the other content types
  if (!data?.page || !data.service) return null;

  return data;
}

export async function getAllServiceSlugs(): Promise<string[]> {
  return SERVICE_SLUGS;
}

/** Turns the service experts into guide cards (the same shape the about page uses). */
export function mapExperts(
  experts: Service["experts"],
): ServiceGuides | undefined {
  if (!experts || !experts.team || !experts.team.length) return undefined;

  return {
    title: experts.main_title,
    description: experts.short_content,
    items: experts.team.map((member) => {
      // The CMS sends a URL string or an { url } object, and sometimes nothing
      const photo = member.featured_image;
      const image = typeof photo === "string" ? photo : photo ? photo.url : "";

      return {
        name: member.title,
        role: member.team_designation || undefined,
        bio: member.excerpt.trim() || undefined,
        image: image.trim() || undefined,
      };
    }),
  };
}
