import type { AboutPage } from "@/lib/api/about";
import {
  AboutHeroSection,
  AboutIntroSection,
  AboutStorySection,
  AboutPhilosophySection,
  AboutMissionVisionSection,
} from "@/components/Aboutpage/our-story";
import { ServiceGuidesSection } from "@/components/Single-Service/service-guides-section";
   

interface AboutTemplateProps {
  about?: AboutPage | null;
}

export default function AboutTemplate({ about }: AboutTemplateProps) {
  return (
    <>
      <AboutHeroSection hero={about?.hero} />
      <AboutIntroSection intro={about?.intro} />
      <AboutStorySection story={about?.story} />
      <AboutPhilosophySection philosophy={about?.philosophy} />
      <AboutMissionVisionSection missionVision={about?.mission_vision} />
      <ServiceGuidesSection
        guides={about?.guides}
         viewAll={{ label: "View all Guides", href: "/guides" }}
      />
    </>
  );
}