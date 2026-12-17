import { PageHero } from "@/components/ui/page-hero";

// Static Version: not in the API
const HERO = {
  title: ["Find the experience", "that suits you"],
  description:
    "Browse all our day hikes, wellness treks, retreats, and cultural journeys across Nepal.",
  cta: { label: "Plan My Journey", href: "/contact" },
  image: "/images/services/yoga-hero.jpg",
  image_alt: "Woman meditating in a peaceful mountain setting",
};

export function ExperiencesHero() {
  return <PageHero id="experiences-hero" hero={HERO} />;
}
