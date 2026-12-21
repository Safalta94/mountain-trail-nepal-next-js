import { PageHero } from "@/components/ui/page-hero";

// Static Version: not in the API
const HERO = {
  title: ["Find the destination", "that calls you"],
  description:
    "Browse our journeys by place, from the hills around Kathmandu to the lakes of Pokhara and the jungles of Chitwan.",
  cta: { label: "Plan My Journey", href: "/contact" },
  image: "/images/journeys/pokhara.jpg",
  image_alt: "Lakeside view of Pokhara with the Himalaya behind",
};

export function DestinationsHero() {
  return <PageHero id="destinations-hero" hero={HERO} />;
}
