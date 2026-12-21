import type { Metadata } from "next";
import { getTravelerReviewsPage } from "@/lib/api/traveler-reviews";
import TravelerReviewsTemplate from "@/modules/shared/traveler-reviews/traveler-reviews-template";

export const metadata: Metadata = {
  title: "Traveler Reviews",
  description:
    "Discover the experiences, memories and special moments shared by travelers who explored Nepal with Mountain Trail.",
};

// The CMS data is fetched per request (no-store), so let this route block
// on the server instead of requiring an instant static shell.
export const instant = false;

export default async function TravelerReviews() {
  const page = await getTravelerReviewsPage();

  return <TravelerReviewsTemplate page={page} />;
}
