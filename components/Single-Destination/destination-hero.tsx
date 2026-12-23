import { PageHero } from "@/components/ui/page-hero";
import type { SingleDestination } from "@/lib/api/single-destination";

interface DestinationHeroProps {
  data: Pick<SingleDestination, "name" | "description" | "image">;
}

export function DestinationHero({ data }: DestinationHeroProps) {
  const hero = {
    title: ["Discover", data.name],
    description:
      data.description ||
      `Day hikes, wellness retreats, and cultural journeys in ${data.name}, planned by our local team.`,
    cta: { label: "Plan My Journey", href: "/contact" },
    image: data.image,
    image_alt: data.name,
  };

  return <PageHero id="destination-hero" hero={hero} />;
}
