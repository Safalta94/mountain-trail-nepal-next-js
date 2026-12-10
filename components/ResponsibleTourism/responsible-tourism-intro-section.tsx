import { SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ResponsibleTourismIntro } from "@/lib/api/responsible-tourism";

const FALLBACK_INTRO: ResponsibleTourismIntro = {
  eyebrow: "Our Responsibility",
  title: ["Better journeys begin with", "responsible choices"],
  paragraphs: [
    "At Mountain Trail, we believe travel should create positive connections between visitors, local communities, and the natural environment.",
    "We aim to encourage thoughtful travel practices that help preserve Nepal's beautiful landscapes, respect its cultural heritage, and support the people who call these places home.",
  ],
};

interface ResponsibleTourismIntroSectionProps {
  intro?: ResponsibleTourismIntro;
}

export function ResponsibleTourismIntroSection({
  intro = FALLBACK_INTRO,
}: ResponsibleTourismIntroSectionProps) {
  return (
    <section id="our-responsibility" className="about-intro__section">
      <div className="container">
        <div className="about-intro__inner">
          <div className="about-intro__heading">
            <p className="about-eyebrow">{intro.eyebrow}</p>
            <SectionHeading
              as="h2"
              align="left"
              title={intro.title}
              className="mb-0!"
            />
          </div>

          <Reveal className="about-intro__text" delay={150}>
            {intro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}