import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import { TripCard } from "@/components/ui/trip-card";
import type { SingleDestination } from "@/lib/api/single-destination";

interface DestinationExperiencesSectionProps {
  data: Pick<
    SingleDestination,
    "name" | "trips_title" | "trips_description" | "trips"
  >;
}

export function DestinationExperiencesSection({
  data,
}: DestinationExperiencesSectionProps) {
  return (
    <Section id="destination-experiences">
      <div className="articles__head">
        <Reveal>
          <SectionHeading
            align="left"
            title={data.trips_title}
            description={data.trips_description || undefined}
            className="mb-0!"
          />
        </Reveal>
      </div>

      {data.trips.length > 0 ? (
        <div className="journeys__grid articles__grid">
          {data.trips.map((trip, i) => (
            <Reveal
              as="article"
              key={trip.slug}
              className="journeys__card h-full"
              delay={(i % 4) * 150}
            >
              <TripCard trip={trip} />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="articles__empty">
          No experiences in {data.name} yet. Contact us to plan a custom journey.
        </p>
      )}
    </Section>
  );
}
