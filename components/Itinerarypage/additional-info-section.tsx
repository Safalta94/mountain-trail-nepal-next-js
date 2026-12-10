import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { ItineraryAdditionalInfo } from "@/lib/api/itinerary";

const BADGE_ICON = "/images/itinerary/badge-check.svg";

const FALLBACK_ADDITIONAL_INFO: ItineraryAdditionalInfo = {
  title: "Additional Information & Essential Tips",
  subtitle: "Trekking Preparation and Practical Information",
  description:
    "Preparing for the Australian Base Camp Wellness Retreat with Dhampus & Sarangkot will give you an advantage in making full use of your experience in the Himalayas. The program combines trekking amidst beautiful scenery with activities such as yoga, mindfulness, and singing bowl meditation. Though it is designed to encourage a relaxed approach, you need to prepare for steep walking and varying temperatures in the mountains. Having appropriate attire, wearing suitable shoes, and being fit can all contribute to making your trek easier and more pleasurable. Adequate preparation ahead of time will enable you to relax more during the open air wellness programs and enjoy the forests and mountainous scenery around the trail.",
  tips: [
    "Improve your stamina before the trek by means of regular walking, hiking, cycling, and stair-climbing exercises.",
    "Arrival in Kathmandu with a warm meet-and-greet and trip briefing upon arrival.",
    "Explore iconic UNESCO sites including Swayambhunath and sacred Buddhist pilgrimage centers.",
    "Experience guided meditation, yoga, Taichi, and teachings with a master across key spiritual sites.",
    "Visit sacred destinations including Namobuddha, Boudha Stupa, and the birthplace of Buddha in Lumbini.",
  ],
};

interface AdditionalInfoSectionProps {
  info?: ItineraryAdditionalInfo;
}

export function AdditionalInfoSection({
  info = FALLBACK_ADDITIONAL_INFO,
}: AdditionalInfoSectionProps) {
  return (
    <Reveal className="additional__section">
      <section id="additional-info" className="contents">
        <h2 className="overview__title">{info.title}</h2>

        <div className="additional__block">
          <div className="additional__intro">
            <h3 className="additional__subtitle">{info.subtitle}</h3>
            <p className="additional__description">{info.description}</p>
          </div>

          <ul className="additional__list">
            {info.tips.map((tip, index) => (
              <li key={`${index}-${tip}`}>
                <Image
                  src={BADGE_ICON}
                  alt="Checkmark badge"
                  aria-hidden="true"
                  width={15}
                  height={15}
                  className="additional__icon"
                />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Reveal>
  );
}