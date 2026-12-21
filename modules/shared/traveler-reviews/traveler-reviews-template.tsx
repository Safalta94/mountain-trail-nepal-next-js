import { ReviewsHeroSection } from "@/components/traveler-reviews/reviews-hero";
import { TestimonialsSection } from "@/components/Homepage/testimonials-section";
import type { TravelerReviewsPage } from "@/lib/api/traveler-reviews";

interface TravelerReviewsTemplateProps {
  page: TravelerReviewsPage | null;
}

export default function TravelerReviewsTemplate({
  page,
}: TravelerReviewsTemplateProps) {
  return (
    <>
      <ReviewsHeroSection page={page} />
      {/* The grid has no heading, so only the reviews are needed */}
      <TestimonialsSection
        variant="grid"
        data={{
          mini_title: "",
          main_title: "",
          short_content: "",
          testimonials: page?.reviews || false,
        }}
      />
    </>
  );
}
