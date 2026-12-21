import type { Metadata } from "next";
import AboutTemplate from "@/modules/shared/components/about/about-template";
import { getOurStoryPage } from "@/lib/api/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Mountain Trail brings together wellness, nature, culture, and adventure to create meaningful experiences in the heart of Nepal.",
};

// The CMS data is fetched per request (no-store), so let this route block
// on the server instead of requiring an instant static shell.
export const instant = false;

export default async function AboutUsPage() {
  const page = await getOurStoryPage();

  return <AboutTemplate page={page} />;
}
