import { DestinationHero } from "@/components/Single-Destination/destination-hero";
import { DestinationExperiencesSection } from "@/components/Single-Destination/destination-experiences-section";
import type { SingleDestination } from "@/lib/api/single-destination";

interface DestinationDetailTemplateProps {
  destination: SingleDestination;
}

export default function DestinationDetailTemplate({
  destination,
}: DestinationDetailTemplateProps) {
  return (
    <>
      <DestinationHero data={destination} />
      <DestinationExperiencesSection data={destination} />
    </>
  );
}
