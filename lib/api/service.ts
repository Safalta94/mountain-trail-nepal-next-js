import { cacheLife } from "next/cache";
import { fetchApi, fetchJson } from "./client";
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

type ServiceInfo = {
  id: number;
  name: string;
  slug: string;
};

type ServiceImage = {
  id: number;
  url: string;
  alt: string;
};

export type ServiceAbout = {
  image: ServiceImage | false | null;
  main_title: string;
  short_content: string;
};

type ServiceTerm = {
  id: number;
  name: string;
  slug: string;
};

type ServiceTripItem = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  featured_image: ServiceImage | false | null;
  trip_duration: string;
  trip_level: ServiceTerm[] | false;
  price: number | string | null;
  trip_activities?: ServiceTerm[] | false | null;
};

export type ServiceTrips = {
  main_title: string;
  short_content: string;
  trips: ServiceTripItem[] | false;
};

type ServiceActivityItem = {
  image: string | false | null;
  title: string;
  short_content: string;
};

export type ServiceActivities = {
  main_title: string;
  short_content: string;
  items: ServiceActivityItem[] | false;
};

type ServiceExpert = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  team_designation?: string | null;
  featured_image: string | ServiceImage | false | null;
};

type ServiceExperts = {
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

// Used only when the service list can't be loaded from WordPress.
const FALLBACK_SERVICE_SLUGS = [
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

  if (!data?.page || !data.service) return null;

  return data;
}

// A service can exist in WordPress without a page. Other errors don't mean
// the page is missing, so the service is kept.
async function hasServicePage(slug: string): Promise<boolean> {
  try {
    await fetchApi<Service>(API_ENDPOINTS.service(slug));
    return true;
  } catch (error) {
    return !(
      error instanceof Error &&
      error.message.startsWith("API request failed: 404")
    );
  }
}

export async function getAllServiceSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("minutes");

  const services = await fetchJson<{ slug: string }[]>(
    API_ENDPOINTS.serviceSlugs,
  ).catch(() => null);

  if (!services?.length) return FALLBACK_SERVICE_SLUGS;

  const slugs = services.map((service) => service.slug);
  const hasPage = await Promise.all(slugs.map(hasServicePage));

  return slugs.filter((_, i) => hasPage[i]);
}

export function mapExperts(
  experts: Service["experts"],
): ServiceGuides | undefined {
  if (!experts || !experts.team || !experts.team.length) return undefined;

  return {
    title: experts.main_title,
    description: experts.short_content,
    items: experts.team.map((member) => {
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
