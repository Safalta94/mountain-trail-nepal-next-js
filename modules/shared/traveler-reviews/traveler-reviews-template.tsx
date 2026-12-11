import { ReviewsHeroSection } from "@/components/traveler-reviews/reviews-hero";
import { TestimonialsSection } from "@/components/Homepage/testimonials-section";
import type { HomepageTestimonials } from "@/lib/api/homepage";

const QUOTE =
  "The hiking experience was incredible! Beautiful mountain views, friendly local guides, and a perfectly organized journey. It was exactly the peaceful escape I needed.";

const FALLBACK_REVIEWS: HomepageTestimonials = {
  eyebrow: "",
  title: [],
  description: "",
  items: [1, 2, 3, 1, 2, 3].map((n) => ({
    quote: QUOTE,
    rating: 4.5,
    name: "Daniel Wilson",
    location: "United Kingdom · Yoga & Wellness Retreat",
    avatar: `/images/testimonials/avatar-${n}.jpg`,
  })),
};

interface TravelerReviewsTemplateProps {
  testimonials?: HomepageTestimonials;
}

export default function TravelerReviewsTemplate({
  testimonials,
}: TravelerReviewsTemplateProps) {
  return (
    <>
      <ReviewsHeroSection />
      <TestimonialsSection
        variant="grid"
        testimonials={testimonials ?? FALLBACK_REVIEWS}
        // className="md:pt-0!"
      />
    </>
  );
}