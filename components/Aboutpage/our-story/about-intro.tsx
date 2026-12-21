import { SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { AboutIntro } from "@/lib/api/about";

interface AboutIntroSectionProps {
  data?: AboutIntro;
}

export function AboutIntroSection({ data }: AboutIntroSectionProps) {
  if (!data) return null;

  return (
    <section id="about-intro" className="about-intro__section">
      <div className="container">
        <div className="about-intro__inner">
          <div className="about-intro__heading">
            <p className="about-eyebrow">{data.mini_title}</p>
            <SectionHeading
              as="h2"
              align="left"
              title={data.main_title}
              className="mb-0!"
            />
          </div>

          <Reveal className="about-intro__text" delay={150}>
            {/* "contents" keeps the <p> tags as direct children for the CSS */}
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
