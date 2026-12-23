import { ResponsibleTourismIntroSection } from "@/components/ResponsibleTourism/responsible-tourism-intro-section";
import { ResponsibleTourismPlanetSection } from "@/components/ResponsibleTourism/responsible-tourism-planet-section";
import { ResponsibleTourismTravelerSection } from "@/components/ResponsibleTourism/responsible-tourism-traveler-section";
import { ResponsibleTourismValuesSection } from "@/components/ResponsibleTourism/responsible-tourism-values-section";
import { CmsPageHero } from "@/components/ui/cms-page-hero";
import type { ResponsibleTourismPage } from "@/lib/api/responsible-tourism";

interface ResponsibleTourismTemplateProps {
  page: ResponsibleTourismPage | null;
}

export default function ResponsibleTourismTemplate({
  page,
}: ResponsibleTourismTemplateProps) {
  return (
    <>
      <CmsPageHero
        id="responsible-tourism-hero"
        page={page?.banner_section ?? null}
      />
      <ResponsibleTourismIntroSection data={page?.our_responsibility} />
      <ResponsibleTourismValuesSection data={page?.we_stand_section} />
      <ResponsibleTourismPlanetSection data={page?.for_our_planet} />
      <ResponsibleTourismTravelerSection data={page?.actions_section} />
    </>
  );
}
