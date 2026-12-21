import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ServiceAbout } from "@/lib/api/service";
import { CmsImage } from "@/components/ui/cms-image";

interface ServiceIntroSectionProps {
  data?: ServiceAbout | false | null;
}

export function ServiceIntroSection({ data }: ServiceIntroSectionProps) {
  // Nothing filled in the CMS: hide the whole section
  if (!data || (!data.main_title && !data.short_content)) return null;

  const { image } = data;

  return (
    <Section id="intro" className="service-intro__section">
      <div className="service-intro__inner">
        <Reveal className="service-intro__image">
          <CmsImage
            src={image && image.url}
            alt={image ? image.alt : ""}
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
          />
        </Reveal>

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
