import Image from "next/image";
import { CmsImage } from "@/components/ui/cms-image";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ResponsibleTourismPlanet } from "@/lib/api/responsible-tourism";
import { getListItems, stripParagraphs } from "@/lib/utils";

const BADGE_ICON = "/images/itinerary/badge-check.svg";

interface ResponsibleTourismPlanetSectionProps {
  data?: ResponsibleTourismPlanet;
}

export function ResponsibleTourismPlanetSection({
  data,
}: ResponsibleTourismPlanetSectionProps) {
  if (!data) return null;

  const description = stripParagraphs(data.short_content.split("<ul")[0]);
  const tips = getListItems(data.short_content);

  return (
    <Section id="care-for-our-planet" className="planet__section">
      <div className="planet__inner">
        <Reveal className="planet__image">
          <CmsImage
            src={data.image_url}
            alt=""
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
          />
        </Reveal>

        <div className="planet__text">
          <SectionHeading
            as="h2"
            align="left"
            eyebrow={data.mini_title}
            title={data.main_title}
            description={description || undefined}
            className="mb-0!"
          />

          {tips.length > 0 && (
            <Reveal delay={150}>
              <ul className="planet__list">
                {tips.map((tip, index) => (
                  <li key={index}>
                    <Image
                      src={BADGE_ICON}
                      alt=""
                      aria-hidden="true"
                      width={15}
                      height={15}
                      className="planet__icon"
                    />
                    <span dangerouslySetInnerHTML={{ __html: tip }} />
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </div>
    </Section>
  );
}
