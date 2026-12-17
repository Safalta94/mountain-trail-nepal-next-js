import { ReviewsHeroSection } from "@/components/traveler-reviews/reviews-hero";
import { TestimonialsSection } from "@/components/Homepage/testimonials-section";
import type { HomepageTestimonials } from "@/lib/api/homepage";

const QUOTE =
  "<p>“The hiking experience was incredible! Beautiful mountain views, friendly local guides, and a perfectly organized journey. It was exactly the peaceful escape I needed.”</p>";

const FALLBACK_REVIEWS: HomepageTestimonials = {
  mini_title: "",
  main_title: "",
  short_content: "",
  testimonials: [1, 2, 3, 1, 2, 3].map((n, index) => ({
    id: index,
    title: "Daniel Wilson",
    content: QUOTE,
    featured_image: `/images/testimonials/avatar-${n}.jpg`,
    review_star: 4.5,
    address: "United Kingdom · Yoga & Wellness Retreat",
  })),
};

export default function TravelerReviewsTemplate() {
  return (
    <>
      <ReviewsHeroSection />
      <TestimonialsSection variant="grid" data={FALLBACK_REVIEWS} />
    </>
  );
}
