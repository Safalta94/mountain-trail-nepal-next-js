import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { ItineraryInclusions } from "@/lib/api/itinerary";

const CHECK_ICON = "/images/inclusions/check.svg";
const CROSS_ICON = "/images/inclusions/cross.svg";

const FALLBACK_INCLUSIONS: ItineraryInclusions = {
  title: "What’s included & what’s not included",
  included: [
    "Three nights of accommodation in teahouses or lodges during the retreat.",
    "2 nights of accommodation in Ghandruk.",
    "Daily yoga and guided meditation sessions.",
    "Singing bowl relaxation and sound meditation sessions.",
    "Guided sunrise meditation experience.",
    "Cultural exploration of Ghandruk village and its traditional Gurung heritage.",
    "Daily breakfast during the retreat.",
    "All applicable local taxes and service charges.",
  ],
  excluded: [
    "International airfare and domestic flights, unless specified in the package.",
    "Accommodation in Pokhara before or after the retreat.",
    "Meals in Pokhara.",
    "Personal expenses, including snacks, beverages, bottled drinks, and hot showers.",
    "Travel insurance covering trekking activities and emergency evacuation.",
    "Personal trekking equipment, clothing, hiking boots, and other gear.",
    "Additional accommodation or transportation required due to delays, weather conditions, or itinerary changes.",
    "All applicable local taxes and service charges.",
  ],
};

interface InclusionsSectionProps {
  inclusions?: ItineraryInclusions;
}

export function InclusionsSection({
  inclusions = FALLBACK_INCLUSIONS,
}: InclusionsSectionProps) {
  return (
    <Reveal className="inclusions__section">
      <section id="inclusions" className="contents">
        <h2 className="overview__title">{inclusions.title}</h2>

        <div className="inclusions__lists">
          <ul className="inclusions__list" aria-label="Included">
            {inclusions.included.map((item) => (
              <li key={item}>
                <span className="inclusions__icon inclusions__icon--check">
                  <Image
                    src={CHECK_ICON}
                    alt="Included"
                    aria-hidden="true"
                    width={9}
                    height={7}
                  />
                </span>
                <span className="inclusions__text">{item}</span>
              </li>
            ))}
          </ul>

          <hr className="inclusions__divider" />

          <ul className="inclusions__list" aria-label="Not included">
            {inclusions.excluded.map((item) => (
              <li key={item}>
                <span className="inclusions__icon inclusions__icon--cross">
                  <Image
                    src={CROSS_ICON}
                    alt="Not included"
                    aria-hidden="true"
                    width={8}
                    height={8}
                  />
                </span>
                <span className="inclusions__text">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Reveal>
  );
}