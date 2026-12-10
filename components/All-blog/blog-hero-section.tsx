import Image from "next/image";
import { SectionHeading } from "@/components/layouts/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import type { BlogHero } from "@/lib/api/blog";

const FALLBACK_HERO: BlogHero = {
  title: ["Stories, ideas & inspiration", "for your next journey"],
  description:
    "Explore travel guides, wellness tips, local stories, and inspiring experiences to help you discover a more meaningful side of Nepal.",
  cta: { label: "Explore Latest Stories", href: "#articles" },
  image: "/images/blog/blog-hero.jpg",
  image_alt: "Hiker walking along a forest trail towards the mountains",
};

interface BlogHeroSectionProps {
  hero?: BlogHero;
}

export function BlogHeroSection({ hero = FALLBACK_HERO }: BlogHeroSectionProps) {
  return (
    <section id="blog-hero" className="service-hero__section">
      <div className="service-hero__pattern">
        <Image
          src="/images/services/hero-pattern.svg"
          alt="hero-pattern"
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