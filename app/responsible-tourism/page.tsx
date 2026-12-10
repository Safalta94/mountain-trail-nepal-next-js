import type { Metadata } from "next";
import { ResponsibleTourismHeroSection } from "@/components/ResponsibleTourism/responsible-tourism-hero";
import { ResponsibleTourismIntroSection } from "@/components/ResponsibleTourism/responsible-tourism-intro-section";
import { ResponsibleTourismValuesSection } from "@/components/ResponsibleTourism/responsible-tourism-values-section";
import { ResponsibleTourismPlanetSection } from "@/components/ResponsibleTourism/responsible-tourism-planet-section";
import { ResponsibleTourismTravelerSection } from "@/components/ResponsibleTourism/responsible-tourism-traveler-section";
import { getResponsibleTourismPageData } from "@/lib/api/responsible-tourism";

export const metadata: Metadata = {
  title: "Responsible Tourism | Explore more, respect more",
  description:
    "Discover Nepal through meaningful journeys that respect nature, celebrate local culture, and support the communities that make every destination special.",
};

export default async function ResponsibleTourismPage() {
  const data = await getResponsibleTourismPageData();

  return (
    <>
      <ResponsibleTourismHeroSection hero={data?.hero} />
      <ResponsibleTourismIntroSection intro={data?.intro} />
      <ResponsibleTourismValuesSection values={data?.values} />
      <ResponsibleTourismPlanetSection planet={data?.planet} />
      <ResponsibleTourismTravelerSection traveler={data?.traveler} />
    </>
  );
}