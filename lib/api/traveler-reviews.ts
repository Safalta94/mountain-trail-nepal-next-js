import type { HomepageCta, HomepageTestimonials } from "./homepage";

export type TravelerReviewsHero = {
  title: string[];
  description: string;
  cta: HomepageCta;
  image: string;
  image_alt: string;
  video?: string;
  stats: { value: string; label: string; caption: string }[];
};

export type TravelerReview = HomepageTestimonials["items"][number];

export type TravelerReviewsPage = {
  hero?: TravelerReviewsHero;
  reviews?: TravelerReview[];
};

export async function getTravelerReviewsPage(): Promise<TravelerReviewsPage | null> {
  return null;
}