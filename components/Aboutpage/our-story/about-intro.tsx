import { SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { AboutIntro } from "@/lib/api/about";

const FALLBACK_INTRO: AboutIntro = {
  eyebrow: "Get to know us",
  title: ["We Believe Every Journey", "Should Mean Something"],
  paragraphs: [
    "Mountain Trail is more than a travel experience. We bring people closer to nature, local culture, and personal wellbeing through thoughtfully designed journeys across Nepal.",
    "From peaceful nature walks and scenic hikes to wellness retreats, yoga, and cultural experiences, we create opportunities to explore, slow down, and reconnect with what matters most.",
  ],
};

interface AboutIntroSectionProps {
  intro?: AboutIntro;
}

export function AboutIntroSection({
  intro = FALLBACK_INTRO,
}: AboutIntroSectionProps) {
  return (
    <section id="about-intro" className="about-intro__section">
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