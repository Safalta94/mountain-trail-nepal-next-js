import type { Metadata } from "next";
import { getResponsibleTourismPage } from "@/lib/api/responsible-tourism";
import ResponsibleTourismTemplate from "@/modules/shared/responsible-tourism/template/responsible-tourism-template";

export const metadata: Metadata = {
  title: "Responsible Tourism | Explore more, respect more",
  description:
    "Discover Nepal through meaningful journeys that respect nature, celebrate local culture, and support the communities that make every destination special.",
};

export const instant = false;

export default async function ResponsibleTourismPage() {
  const page = await getResponsibleTourismPage();

  return <ResponsibleTourismTemplate page={page} />;
}
