import {
  AboutIntroSection,
  AboutStorySection,
  AboutPhilosophySection,
  AboutMissionVisionSection,
  AboutGuidesSection,
} from "@/components/Aboutpage/our-story";
import { CmsPageHero } from "@/components/ui/cms-page-hero";
import type { OurStoryPage } from "@/lib/api/about";

interface AboutTemplateProps {
  page: OurStoryPage | null;
}

export default function AboutTemplate({ page }: AboutTemplateProps) {
  return (
    <>
      <CmsPageHero id="about-hero" page={page} />
      <AboutIntroSection data={page?.get_to_know_section} />
      <AboutStorySection data={page?.our_journy_section} />
      <AboutPhilosophySection data={page?.philosophy_section} />
      <AboutMissionVisionSection data={page?.vision_mission_section} />
      <AboutGuidesSection data={page?.expert_section} />
    </>
  );
}
