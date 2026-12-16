import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { ItineraryPacking } from "@/lib/api/itinerary";

const POINTER_ICON = "/images/packing/pointer.svg";

const FALLBACK_PACKING: ItineraryPacking = {
  title: "Packing Essentials for Your Himalayan Wellness Trek",
  description:
    "Packing smartly for the Wellness Retreat allows you to be comfortable during the trek while making space for rest and wellness practices. The trail will take you through forest paths, stone staircases, mountain villages, and elevated viewing spots where the temperature and weather might vary from morning till afternoon. Packing light clothes, comfortable shoes, and trekking gear makes the walk easy and prepares you for cooler mornings and warmer afternoons and the possibility of rain. As the retreat also comprises yoga, mindfulness exercises, and singing bowl experiences, bring some of your wellness stuff along with the trekking gear. Below mentioned is the basic list we have curated for you to help pack:",
  groups: [
    {
      title: "Head and Face Protection",
      icon: "/images/packing/head.svg",
      items: [
        "Wide-brimmed hat or lightweight sun hat",
        "Baseball cap",
        "Sunglasses with UV protection",
        "Buff, bandana, or lightweight neck gaiter",
      ],
    },
    {
      title: "Upper Body",
      icon: "/images/packing/upper-body.svg",
      items: [
        "Breathable, quick-drying T-shirts",
        "Long-sleeved shirts",
        "Lightweight outdoor shirts",
        "Light fleece or warm layer",
        "Lightweight rain jacket or waterproof shell",
        "Quick-drying base layers",
      ],
    },
    {
      title: "Lower Body",
      icon: "/images/packing/lower-body.svg",
      items: [
        "Lightweight trekking trousers",
        "Quick-drying outdoor pants",
        "Comfortable walking trousers",
        "Shorts for relaxing at the accommodation (optional)",
        "Lightweight rain pants",
        "Necessary undergarments",
      ],
    },
    {
      title: "Footwear",
      icon: "/images/packing/footwear.svg",
      items: [
        "Broken-in trekking shoes or boots",
        "Comfortable sandals for the homestay",
        "Moisture-wicking trekking socks",
        "Extra pair of socks",
        "Gaiters (optional)",
      ],
    },
    {
      title: "Accessories and Wildlife Essentials",
      icon: "/images/packing/accessories.svg",
      items: [
        "Binoculars for birdwatching and spotting distant wildlife",
        "Trekking poles",
        "Reusable water bottle",
        "Headlamp or small torch",
        "Insect repellent",
      ],
    },
    {
      title: "Backpacks and Luggage",
      icon: "/images/packing/backpack.svg",
      items: [
        "Small daypack (20–30L)",
        "Waterproof rain cover",
        "Dry bags or zip pouches",
        "Duffel bag for the main luggage",
      ],
    },
    {
      title: "Toiletries, personal care and documents",
      icon: "/images/packing/toiletries.svg",
      items: [
        "Toothbrush and toothpaste",
        "Quick-drying personal towel",
        "Sunscreen and lip balm",
        "Personal medications and first-aid basics",
        "Passport, permits, and travel insurance copies",
      ],
    },
    {
      title: "Optional Items Worth Carrying",
      icon: "/images/packing/optional.svg",
      items: [
        "Yoga mat or light travel mat",
        "Journal and pen",
        "Power bank",
        "Camera",
        "Light snacks",
      ],
    },
  ],
};

interface PackingSectionProps {
  packing?: ItineraryPacking;
}

export function PackingSection({
  packing = FALLBACK_PACKING,
}: PackingSectionProps) {
  // Two masonry columns from 640px up: left = 0, 2, 4, 6 and right = 1, 3, 5, 7.
  // Below that the columns collapse and `order` restores the original sequence.
  const columns = [
    packing.groups.filter((_, i) => i % 2 === 0),
    packing.groups.filter((_, i) => i % 2 === 1),
  ];

  return (
    <section id="packing" className="packing__section">
      <Reveal className="packing__intro">
        <h2 className="overview__title">{packing.title}</h2>
        <p className="packing__description">{packing.description}</p>
      </Reveal>

      <div className="packing__grid">
        {columns.map((column, colIndex) => (
          <div key={colIndex} className="packing__column">
            {column.map((group, i) => {
              const index = i * 2 + colIndex; // position in the original list

              return (
                <div key={group.title} style={{ order: index }}>
                  <Reveal delay={index * 100}>
                    <div className="packing__card">
                      <div className="packing__card-head">
                        <span className="packing__card-icon">
                          <Image
                            src={group.icon}
                            alt=""
                            aria-hidden="true"
                            width={20}
                            height={20}
                          />
                        </span>
                        <h3 className="packing__card-title">{group.title}</h3>
                      </div>

                      <ul className="packing__list">
                        {group.items.map((item) => (
                          <li key={item}>
                            <Image
                              src={POINTER_ICON}
                              alt=""
                              aria-hidden="true"
                              width={19}
                              height={16}
                              className="packing__pointer"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}