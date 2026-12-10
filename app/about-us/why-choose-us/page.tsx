import type { Metadata } from "next";
import { getWhyChooseUsPage } from "@/lib/api/why-choose-us";
import WhyChooseUsTemplate from "@/modules/shared/components/about/why-choose-us-template";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description:
    "Meaningful experiences, guided by local knowledge. Discover why travellers choose Mountain Trail Nepal.",
};

export default async function WhyChooseUs() {
  const page = await getWhyChooseUsPage();

  return <WhyChooseUsTemplate page={page} />;
}