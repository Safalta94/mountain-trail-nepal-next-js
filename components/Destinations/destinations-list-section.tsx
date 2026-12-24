import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import { TripCard } from "@/components/ui/trip-card";
import type { HandpickedTrip } from "@/lib/api/homepage";

interface DestinationsListSectionProps {
  data: HandpickedTrip[];
}

export function DestinationsListSection({ data }: DestinationsListSectionProps) {
  return (
    <Section id="all-destinations">
      <div className="articles__head">
        <Reveal>
          <SectionHeading
            align="left"
            title="Where Nepal Takes You"
            className="mb-0!"
          />
        </Reveal>
      </div>

      {data.length > 0 ? (
        <div className="journeys__grid articles__grid">
          {data.map((destination, i) => (
            <Reveal
              as="article"
              key={destination.slug}
              className="journeys__card h-full"
              delay={(i % 4) * 150}
            >
              <TripCard trip={destination} />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="articles__empty">No destinations found.</p>
      )}
    </Section>
  );
}
