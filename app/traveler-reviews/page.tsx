// import type { Metadata } from "next";
// import { cacheLife } from "next/cache";
// import TravelerReviewsTemplate from "@/modules/shared/traveler-reviews/traveler-reviews-template";
// import { getTravelerReviewsPage } from "@/lib/api/traveler-reviews";

// export const metadata: Metadata = {
//   title: "Traveler Reviews",
//   description:
//     "Experiences, memories, and special moments shared by travelers who explored Nepal with Mountain Trail.",
// };

// export default async function TravelerReviewsPage() {
//   "use cache";
//   cacheLife({ revalidate: 60 });

//   const data = await getTravelerReviewsPage().catch(() => undefined);

//   return <TravelerReviewsTemplate data={data} />;
// }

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