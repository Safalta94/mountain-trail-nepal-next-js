import { fetchApi } from "./client";
import type { CmsPage } from "./cms-page";
import { API_ENDPOINTS } from "./endpoints";
import type { HomepageCta, Testimonial } from "./homepage";

export type TravelerReviewsHero = {
  title: string | string[];
  description?: string;
  cta: HomepageCta;
  image: string;
  image_alt: string;
  video?: string;
  stats: { value: string; label: string; caption: string }[];
};

export type TravelerReviewsStat = {
  rev_review_number: string;
  rev_title: string;
  rev_short_content: string;
};

export type TravelerReviewsPage = CmsPage & {
  banner_video: string | null;
  /** The stats shown on the hero image */
  banner_extra_details: TravelerReviewsStat[] | false | null;
  reviews?: Testimonial[] | false;
};

/** The "Traveler Reviews" page (null if the CMS can't be reached). */
export async function getTravelerReviewsPage(): Promise<TravelerReviewsPage | null> {
  return fetchApi<TravelerReviewsPage>(API_ENDPOINTS.reviews).catch(() => null);
}
