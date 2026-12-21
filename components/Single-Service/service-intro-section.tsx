import Image from "next/image";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ServiceAbout } from "@/lib/api/service";
import { decodeHtml } from "@/lib/utils";

interface ServiceIntroSectionProps {
  data?: ServiceAbout | false | null;
}

export function ServiceIntroSection({ data }: ServiceIntroSectionProps) {
  if (!data) return null;

  const { image } = data;

  return (
    <Section id="intro" className="service-intro__section">
      <div className="service-intro__inner">
        {image && (
          <Reveal className="service-intro__image">
            <Image
              src={image.url}
              // The CMS alt is empty, so use the title
              alt={image.alt || decodeHtml(data.main_title)}
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
            />
          </Reveal>
        )}

        <div className="service-intro__text">
          <SectionHeading
            align="left"
            title={data.main_title}
            className="mb-0! md:mb-0!"
          />
          <Reveal delay={150} className="service-intro__body">
            {/* "contents" keeps the <p> tags as direct children for the CSS */}
            <div
              className="contents"
              dangerouslySetInnerHTML={{ __html: data.short_content }}
            />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
