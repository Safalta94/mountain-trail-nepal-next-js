import type { Metadata } from "next";
import TravelerReviewsTemplate from "@/modules/shared/traveler-reviews/traveler-reviews-template";

export const metadata: Metadata = {
  title: "Traveler Reviews",
  description:
    "Discover the experiences, memories and special moments shared by travelers who explored Nepal with Mountain Trail.",
};

export default function TravelerReviews() {
  return <TravelerReviewsTemplate />;
}
