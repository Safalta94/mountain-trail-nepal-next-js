import { PageHero } from "@/components/ui/page-hero";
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
  return <PageHero id="service-hero" hero={hero} />;
}
