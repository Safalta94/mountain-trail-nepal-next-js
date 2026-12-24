import { PageHero } from "@/components/ui/page-hero";
import type { SingleDestination } from "@/lib/api/single-destination";

interface DestinationHeroProps {
  data: Pick<SingleDestination, "name" | "title" | "description" | "cta" | "image">;
}

export function DestinationHero({ data }: DestinationHeroProps) {
  const hero = {
    title: data.title,
    description: data.description,
    cta: data.cta,
    image: data.image,
    image_alt: data.name,
  };

  return <PageHero id="destination-hero" hero={hero} />;
}
