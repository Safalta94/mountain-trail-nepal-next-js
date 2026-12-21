import Image from "next/image";
import { CmsImage } from "@/components/ui/cms-image";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ResponsibleTourismPlanet } from "@/lib/api/responsible-tourism";

const BADGE_ICON = "/images/itinerary/badge-check.svg";

const FALLBACK_PLANET: ResponsibleTourismPlanet = {
  eyebrow: "Care for our planet",
  title: ["Keep Nepal beautiful for", "generations to come"],
  description:
    "Nepal's mountains, forests, rivers, and wildlife deserve care and respect. We encourage responsible outdoor practices that help reduce our impact on these natural environments.",
  tips: [
    "Carry reusable water bottles and avoid single-use plastics.",
    "Take all waste back with you.",
    "Stay on designated trails.",
    "Avoid disturbing wildlife and plants.",
    "Respect protected areas and local environmental guidelines.",
  ],
  image: "/images/responsible-tourism/care-for-planet.jpg",
  image_alt: "Hand holding a glass globe with a tree growing beside a butterfly",
};

interface ResponsibleTourismPlanetSectionProps {
  planet?: ResponsibleTourismPlanet;
}

export function ResponsibleTourismPlanetSection({
  planet = FALLBACK_PLANET,
}: ResponsibleTourismPlanetSectionProps) {
  return (
    <Section id="care-for-our-planet" className="planet__section">
      <div className="planet__inner">
        <Reveal className="planet__image">
          <CmsImage
            src={planet.image}
            alt={planet.image_alt}
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
          />
        </Reveal>

        <div className="planet__text">
          <SectionHeading
            as="h2"
            align="left"
            eyebrow={planet.eyebrow}
            title={planet.title}
            description={planet.description}
            className="mb-0!"
          />

          <Reveal delay={150}>
            <ul className="planet__list">
              {planet.tips.map((tip, index) => (
                <li key={`${index}-${tip}`}>
                  <Image
                    src={BADGE_ICON}
                    alt="Checkmark badge"
                    aria-hidden="true"
                    width={15}
                    height={15}
                    className="planet__icon"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}