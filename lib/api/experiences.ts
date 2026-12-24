import { cacheLife } from "next/cache";
import { formatDuration } from "@/lib/utils";
import { fetchApi, fetchJson } from "./client";
import type { CmsPage } from "./cms-page";
import { API_ENDPOINTS } from "./endpoints";
import type { HandpickedTrip } from "./homepage";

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

type ExperiencesPage = CmsPage & {
  all_packagaes: HandpickedTrip[] | false;
};

export function mapTrip(trip: WpTrip): Experience {
  const terms = trip._embedded["wp:term"].flat();
  const level = terms.find((term) => term.taxonomy === "trip-level");
  const types = terms.filter((term) => term.taxonomy === "service");

  return {
    title: trip.title.rendered,
    slug: trip.slug,
    excerpt: trip.excerpt.rendered.replace(/<\/?p>/g, ""),
    featured_image: trip._embedded["wp:featuredmedia"]?.[0].source_url ?? false,
    trip_levels: level ? [{ name: level.name, slug: level.slug, icon: "" }] : false,
    types: types.map((type) => type.name),
  };
}

export async function getExperiencesPage(): Promise<ExperiencesPage | null> {
  "use cache";
  cacheLife("minutes");

  return fetchApi<ExperiencesPage>(API_ENDPOINTS.allExperiences).catch(
    () => null,
  );
}

// The trips come from the CMS page. It has no search or service types, so
// those come from the WordPress posts.
export async function getAllExperiences(search: string): Promise<Experience[]> {
  "use cache";
  cacheLife("minutes");

  const [page, posts] = await Promise.all([
    getExperiencesPage(),
    fetchJson<WpTrip[]>(API_ENDPOINTS.trips(search)),
  ]);
  const matches = posts.map(mapTrip);
  if (!page?.all_packagaes) return matches;

  return page.all_packagaes.flatMap((trip) => {
    const match = matches.find(({ slug }) => slug === trip.slug);
    if (!match) return [];

    return {
      title: trip.title,
      slug: trip.slug,
      excerpt: trip.excerpt,
      featured_image: trip.featured_image,
      duration: formatDuration(trip.duration ?? ""),
      trip_levels: trip.trip_levels,
      types: match.types,
    };
  });
}
