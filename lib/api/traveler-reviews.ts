import type { HomepageCta } from "./homepage";

export type TravelerReviewsHero = {
  title: string[];
  description: string;
  cta: HomepageCta;
  image: string;
  image_alt: string;
  video?: string;
  stats: { value: string; label: string; caption: string }[];
};
