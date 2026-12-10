import Image from "next/image";
import { SectionHeading } from "@/components/layouts/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import type { ServiceHero } from "@/lib/api/service";

const FALLBACK_HERO: ServiceHero = {
  title: ["Yoga, meditation", "& spirituality"],
  description:
    "Want to reconnect with yourself in the Himalayas? Experience a 3-day mindful sanctuary high in the Annapurna foothills with ancient stone alleys, sunrise pranayama, singing bowl resonance, and warm Gurung hospitality.",
  cta: { label: "Explore All Experiences", href: "#trips" },
  image: "/images/services/yoga-hero.jpg",
  image_alt: "Woman meditating in a peaceful mountain setting",
};

interface ServiceHeroSectionProps {
  hero?: ServiceHero;
}

export function ServiceHeroSection({
  hero = FALLBACK_HERO,
}: ServiceHeroSectionProps) {
  return (
    <section id="service-hero" className="service-hero__section">
      <div className="service-hero__pattern">
        <Image
          src="/images/services/hero-pattern.svg"
          alt="Decorative pattern"
          aria-hidden="true"
          width={342}
          height={342}
        />
      </div>

      <div className="container">
        <div className="service-hero__inner">
          <div className="service-hero__text">
            <SectionHeading
              as="h1"
              align="left"
              title={hero.title}
              description={hero.description}
              className="max-w-[600px] mb-0!"
              descriptionClassName="mt-6! md:mt-4!"
            />

            <Reveal delay={250}>
              <Button href={hero.cta.href}>{hero.cta.label}</Button>
            </Reveal>
          </div>

          <Reveal className="service-hero__image" delay={150}>
            <Image
              src={hero.image}
              alt={hero.image_alt}
              fill
              priority
              sizes="(min-width: 1024px) 523px, 100vw"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}