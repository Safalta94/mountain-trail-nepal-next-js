"use client";

import { useState } from "react";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import { TripCard } from "@/components/ui/trip-card";
import type { Experience } from "@/lib/api/experiences";

const ALL_FILTER = "All Experiences";

interface ExperiencesListSectionProps {
  data: Experience[];
}

export function ExperiencesListSection({ data }: ExperiencesListSectionProps) {
  const [activeFilter, setActiveFilter] = useState(ALL_FILTER);

  const filters = [ALL_FILTER, ...new Set(data.flatMap((trip) => trip.types))];
  const trips =
    activeFilter === ALL_FILTER
      ? data
      : data.filter((trip) => trip.types.includes(activeFilter));

  return (
    <Section id="all-experiences">
      <div className="articles__head">
        <Reveal>
          <SectionHeading align="left" title="All Experiences" className="mb-0!" />
        </Reveal>

        <Reveal>
          <div className="articles__filters">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className="articles__filter"
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                dangerouslySetInnerHTML={{ __html: filter }}
              />
            ))}
          </div>
        </Reveal>
      </div>

      {trips.length > 0 ? (
        <div className="journeys__grid articles__grid">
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
      ) : (
        <p className="articles__empty">No experiences found.</p>
      )}
    </Section>
  );
}
