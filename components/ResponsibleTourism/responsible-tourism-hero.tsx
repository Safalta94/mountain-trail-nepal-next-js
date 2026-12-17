import { PageHero } from "@/components/ui/page-hero";
import type { ResponsibleTourismHero } from "@/lib/api/responsible-tourism";

const FALLBACK_HERO: ResponsibleTourismHero = {
  title: ["Explore more. respect", "more. leave a positive", "impact."],
  description:
    "Discover Nepal through meaningful journeys that respect nature, celebrate local culture, and support the communities that make every destination special.",
  cta: { label: "Explore Our Approach", href: "#our-responsibility" },
  image: "/images/responsible-tourism/hero.jpg",
  image_alt: "Hands holding a young plant growing from soil",
};

interface ResponsibleTourismHeroSectionProps {
  hero?: ResponsibleTourismHero;
}

export function ResponsibleTourismHeroSection({
  hero = FALLBACK_HERO,
}: ResponsibleTourismHeroSectionProps) {
  return <PageHero id="responsible-tourism-hero" hero={hero} />;
}
