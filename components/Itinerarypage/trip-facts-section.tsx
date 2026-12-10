import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { ItineraryTripFacts } from "@/lib/api/itinerary";

const FALLBACK_TRIP_FACTS: ItineraryTripFacts = {
  tag: "Trip Facts",
  items: [
    {
      label: "Duration",
      value: "12D / 11N",
      icon: "/images/trip-facts/duration.svg",
    },
    {
      label: "Route",
      value: "Kathmandu • Gandaki",
      icon: "/images/trip-facts/route.svg",
    },
    {
      label: "Activity",
      value: "Wellness & Rafting",
      icon: "/images/trip-facts/activity.svg",
    },
    {
      label: "Accommodations",
      value: "Tents & Homestay",
      icon: "/images/trip-facts/accommodations.svg",
    },
    {
      label: "Meals",
      value: "All Meals (B, L, D)",
      icon: "/images/trip-facts/meals.svg",
    },
    {
      label: "Difficulty",
      value: "Moderate Grade",
      icon: "/images/trip-facts/difficulty.svg",
    },
  ],
};

interface TripFactsSectionProps {
  facts?: ItineraryTripFacts;
}

export function TripFactsSection({
  facts = FALLBACK_TRIP_FACTS,
}: TripFactsSectionProps) {
  return (
    <section id="trip-facts" className="trip-facts__section">
      <Reveal className="trip-facts__card">
        <span className="trip-facts__tag">{facts.tag}</span>

        <dl className="trip-facts__list">
          {facts.items.map((item) => (
            <div key={item.label} className="trip-facts__item">
              <div className="trip-facts__icon">
                <Image
                  src={item.icon}
                  alt={`${item.label} icon`}
                  aria-hidden="true"
                  width={21}
                  height={21}
                />
              </div>

              <div className="trip-facts__text">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}