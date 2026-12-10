import Image from "next/image";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ServiceIntro } from "@/lib/api/service";

const FALLBACK_INTRO: ServiceIntro = {
  title: "The sacred geography of renewal",
  paragraphs: [
    "For millennia, sages, rishis, and Buddhist masters retreated into the high folds of the Himalayas. The physical mass of these ancient tectonic giants alters the nervous system: air saturated with pristine negative ions, skies unfiltered by city luminescence, and an acoustic silence so total you hear your own heartbeat settle into equilibrium.",
    "At Mountain Trail Nepal, spirituality is neither an aesthetic trend nor a rigid dogma. It is an intentional homecoming. We convene at the literal meeting point of Vedic science and Tibetan Vajrayana traditions, walking trails where every ridge carries prayer flags whispering compassion into the mountain wind.",
  ],
  image: "/images/services/hero.jpg",
  image_alt: "Meditating with the Annapurna range behind",
};

interface ServiceIntroSectionProps {
  intro?: ServiceIntro;
}

export function ServiceIntroSection({
  intro = FALLBACK_INTRO,
}: ServiceIntroSectionProps) {
  return (
    <Section id="intro" className="service-intro__section">
      <div className="service-intro__inner">
        <Reveal className="service-intro__image">
          <Image
            src={intro.image}
            alt={intro.image_alt}
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
          />
        </Reveal>

        <div className="service-intro__text">
          <SectionHeading
            align="left"
            title={intro.title}
            className="mb-0! md:mb-0!"
          />
          <Reveal delay={150} className="service-intro__body">
            {intro.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}