import { SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ResponsibleTourismSection } from "@/lib/api/responsible-tourism";

interface ResponsibleTourismIntroSectionProps {
  data?: ResponsibleTourismSection;
}

export function ResponsibleTourismIntroSection({
  data,
}: ResponsibleTourismIntroSectionProps) {
  if (!data) return null;

  return (
    <section id="our-responsibility" className="about-intro__section">
      <div className="container">
        <div className="about-intro__inner">
          <div className="about-intro__heading">
            <SectionHeading
              as="h2"
              align="left"
              eyebrow={data.mini_title}
              title={data.main_title}
              className="mb-0!"
            />
          </div>

          <Reveal className="about-intro__text" delay={150}>
            <div
              className="contents"
              dangerouslySetInnerHTML={{ __html: data.short_content }}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
