import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { ItineraryOverview } from "@/lib/api/itinerary";

const FALLBACK_OVERVIEW: ItineraryOverview = {
  sections: [
    {
      title: "Trip overview",
      paragraphs: [
        "Embark on a transformative Retreat Holiday Nepal experience, where holistic wellness, spirituality, and culture come together in the heart of the Himalayas. This carefully designed 8-day Retreat Holiday combines yoga, meditation, sound healing, Taichi, and mindful exploration for relaxation and inner peace,",
        "Discover Nepal's sacred heritage through visits to Swayambhu, Boudha, Pashupatinath, Namobuddha, and Lumbini, the birthplace of Shakyamuni Gautam Buddha. Continue to Pokhara, where serene lakes, mountain views, and wellness activities create the perfect setting for rejuvenation and reflection.",
        "A good introduction to wellness way of living for mental and physical health – this wellness retreat in Nepal offers a balanced blend of spiritual discovery, cultural immersion, and holistic well-being, providing an enriching experience for harmonizing body, mind and soul.",
      ],
    },
    {
      title: "Discover nepal through mindful travel & local experiences",
      paragraphs: [
        "The 4 days of authentic Nepal wellness & nature experience is a well-planned itinerary that aims at offering tourists a glimpse into the more authentic side of Nepal. As compared to focusing on just the regular tourist sites, this tour focuses on relaxing in the natural surroundings and wellness. Starting from the city of Kathmandu, this tour will slowly take you towards the neighboring hills and countryside areas. It will provide tourists with a chance to enjoy a relaxed vacation in Nepal.",
        "Your adventure begins with a drive from Kathmandu to Gola Bhanjyang and further to Jyamrung Danda, where one can get into the perfect conditions for meditative travel with the presence of green hills, wide landscapes, terraces, and mountains. Our next destination is Sukaura Village, where we have a chance to discover rural Nepal. Instead of moving quickly from one place of interest to another, it would be great to take a walk around the village and immerse yourself in the life of locals.",
        "Moving further towards the Gandaki River, the journey becomes more serene at the Riverside Camp. Spending some moments by the river enables you to escape from routine and embrace the beauty of nature. According to the schedule, visitors may take time to relax and reflect, go on a stroll, or engage in wellness-related pursuits. The presence of flowing water and an open space is favourable to relaxation and self-renewal.",
      ],
    },
  ],
  highlights: {
    title: "Highlights",
    items: [
      "A curated 8-day spiritual and cultural journey through Nepal, blending heritage, meditation, and Himalayan landscapes.",
      "Arrival in Kathmandu with a warm meet-and-greet and trip briefing upon arrival.",
      "Explore iconic UNESCO sites including Swayambhunath and sacred Buddhist pilgrimage centers.",
      "Experience guided meditation, yoga, Taichi, and teachings with a master across key spiritual sites.",
      "Visit sacred destinations including Namobuddha, Boudha Stupa, and the birthplace of Buddha in Lumbini.",
    ],
  },
};

interface OverviewSectionProps {
  overview?: ItineraryOverview;
}

export function OverviewSection({
  overview = FALLBACK_OVERVIEW,
}: OverviewSectionProps) {
  return (
    <section id="trip-overview" className="overview__section">
      {overview.sections.map((section) => (
        <Reveal key={section.title} className="overview__block">
          <h2 className="overview__title">{section.title}</h2>

          <div className="overview__text">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      ))}

      <Reveal className="overview__block">
        <h2 className="overview__title">{overview.highlights.title}</h2>

        <ul className="overview__highlights">
          {overview.highlights.items.map((item) => (
            <li key={item}>
              <Image
                src="/images/itinerary/badge-check.svg"
                alt="Checkmark badge"
                aria-hidden="true"
                width={15}
                height={15}
                className="overview__check"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}