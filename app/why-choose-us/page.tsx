import type { Metadata } from "next";
import { getHomepageData } from "@/lib/api/homepage";
import WhyChooseUsTemplate from "@/modules/shared/components/about/why-choose-us-template";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description:
    "Meaningful experiences, guided by local knowledge. Discover why travellers choose Mountain Trail Nepal.",
};

// Homepage data is fetched per request (no-store), so let this route block
// on the server instead of requiring an instant static shell.
export const instant = false;

export default async function WhyChooseUs() {
  const homepage = await getHomepageData();

  return <WhyChooseUsTemplate homepage={homepage} />;
}
