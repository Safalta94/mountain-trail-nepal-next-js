import type { AboutHero } from "@/lib/api/about";
import type {
  HomepageTestimonials,
  HomepageWhyTravel,
} from "@/lib/api/homepage";

export type WhyChooseUsPage = {
  hero?: AboutHero;
  reasons?: HomepageWhyTravel;
  testimonials?: HomepageTestimonials;
};

export async function getWhyChooseUsPage(): Promise<WhyChooseUsPage | null> {
  return null;
}