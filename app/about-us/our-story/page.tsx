import type { Metadata } from "next";
import AboutTemplate from "@/modules/shared/components/about/about-template";
import { getAboutUsPage } from "@/lib/api/about";

export const metadata: Metadata = {
  title: "About Us | Mountain Trail Nepal",
  description:
    "Mountain Trail brings together wellness, nature, culture, and adventure to create meaningful experiences in the heart of Nepal.",
};

export default async function AboutUsPage() {
  const about = await getAboutUsPage();

  return <AboutTemplate about={about} />;
}