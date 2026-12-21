import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import { TripCard } from "@/components/ui/trip-card";
import type { HomepageHandpickedTrips } from "@/lib/api/homepage";

interface JourneysSectionProps {
  data?: HomepageHandpickedTrips;
}

export function JourneysSection({ data }: JourneysSectionProps) {
  const trips = data?.select_handpicked_trips || [];

  if (!data || !trips.length) return null;

  return (
    <Section id="journeys" className="pt-0 md:pt-0">
      <Reveal>
        <SectionHeading
          eyebrow={data.mini_title}
          title={data.main_title}
          description={data.short_content}
        />
      </Reveal>

      <div className="journeys__grid grid-centered-4">
        {trips.map((trip, i) => (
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
    </Section>
  );
}
