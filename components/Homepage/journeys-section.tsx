import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import { TripCard } from "@/components/ui/trip-card";
import type { HomepageHandpickedTrips } from "@/lib/api/homepage";

interface JourneysSectionProps {
  data?: HomepageHandpickedTrips;
  id?: string;
  className?: string;
  variant?: "default" | "compact";
}

export function JourneysSection({
  data,
  id = "journeys",
  className = "pt-0 md:pt-0",
  variant = "default",
}: JourneysSectionProps) {
  const trips = data?.select_handpicked_trips || [];

  if (!data || !trips.length) return null;

  const isCompact = variant === "compact";

  return (
    <Section id={id} className={className}>
      {isCompact ? (
        <h2 className="journeys__heading">{data.main_title}</h2>
      ) : (
        <Reveal>
          <SectionHeading
            eyebrow={data.mini_title}
            title={data.main_title}
            description={data.short_content}
          />
        </Reveal>
      )}

      <div className={`journeys__grid ${isCompact ? "" : "grid-centered-4"}`}>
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
