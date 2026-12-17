import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { ItineraryFacts } from "@/lib/api/itinerary";

interface TripFactsSectionProps {
  data?: ItineraryFacts;
}

export function TripFactsSection({ data }: TripFactsSectionProps) {
  if (!data) return null;

  const items = [
    { label: "Duration", icon: "duration", value: data.duration },
    { label: "Route", icon: "route", value: data.route },
    // Static Version: not in the API
    { label: "Activity", icon: "activity", value: "Wellness & Rafting" },
    { label: "Accommodations", icon: "accommodations", value: data.accommodations },
    { label: "Meals", icon: "meals", value: data.meals },
    // Static Version: not in the API
    { label: "Difficulty", icon: "difficulty", value: "Moderate Grade" },
  ].filter((item) => item.value);

  return (
    <section id="trip-facts" className="trip-facts__section">
      <Reveal className="trip-facts__card">
        <span className="trip-facts__tag">Trip Facts</span>

        <dl className="trip-facts__list">
          {items.map((item) => (
            <div key={item.label} className="trip-facts__item">
              <div className="trip-facts__icon">
                <Image
                  src={`/images/trip-facts/${item.icon}.svg`}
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
