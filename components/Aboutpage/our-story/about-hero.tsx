import { PageHero } from "@/components/ui/page-hero";
import type { AboutHero } from "@/lib/api/about";

const FALLBACK_HERO: AboutHero = {
  title: ["More than a journey,", "it’s a way to reconnect"],
  description:
    "Mountain Trail brings together wellness, nature, culture, and adventure to create meaningful experiences in the heart of Nepal.",
  cta: { label: "Explore All Experiences", href: "/experiences" },
  image: "/images/services/yoga-hero.jpg",
  image_alt: "Woman meditating in a peaceful mountain setting",
};

interface AboutHeroSectionProps {
  hero?: AboutHero;
}

export function AboutHeroSection({
  hero = FALLBACK_HERO,
}: AboutHeroSectionProps) {
  return <PageHero id="about-hero" hero={hero} />;
}
