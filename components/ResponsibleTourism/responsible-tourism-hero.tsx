import Image from "next/image";
import { SectionHeading } from "@/components/layouts/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import type { ResponsibleTourismHero } from "@/lib/api/responsible-tourism";

const DEFAULT_HERO: ResponsibleTourismHero = {
  title: ["Explore more. respect", "more. leave a positive", "impact."],
  description:
    "Discover Nepal through meaningful journeys that respect nature, celebrate local culture, and support the communities that make every destination special.",
  cta: { label: "Explore Our Approach", href: "#our-responsibility" },
  image: "/images/responsible-tourism/hero.jpg",
  image_alt: "Hands holding a young plant growing from soil",
};

type ResponsibleTourismHeroSectionProps = {
  hero?: ResponsibleTourismHero;
};

export function ResponsibleTourismHeroSection({
  hero,
}: ResponsibleTourismHeroSectionProps) {
  const content = hero ?? DEFAULT_HERO;

  return (
    <section id="responsible-tourism-hero" className="service-hero__section">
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
              title={content.title}
              description={content.description}
              className="max-w-[600px] mb-0!"
              descriptionClassName="mt-6! md:mt-4!"
            />

            <Reveal delay={250}>
              <Button href={content.cta.href}>{content.cta.label}</Button>
            </Reveal>
          </div>

          <Reveal className="service-hero__image" delay={150}>
            <Image
              src={content.image}
              alt={content.image_alt}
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