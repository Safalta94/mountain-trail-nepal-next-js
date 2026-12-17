import { API_ENDPOINTS } from "./endpoints";
import type { FaqItem } from "./faq";
import type { HomepageCta, HomepageJourneys } from "./homepage";

export type ItineraryHero = {
  back: HomepageCta;
  eyebrow: string;
  title: string | string[];
  description: string;
  images: {
    src: string;
    alt: string;
  }[];
  download_href?: string | null;
};

export type ItineraryTripFacts = {
  tag: string;
  items: {
    label: string;
    value: string;
    icon: string;
  }[];
};

export type ItineraryOverview = {
  sections: {
    title: string;
    paragraphs: string[];
  }[];
  highlights: {
    title: string;
    items: string[];
  };
};

export type ItineraryBooking = {
  priceLabel: string;
  price: number;
  /** When set (and lower than `price`), shown as the main price with `price` struck through. */
  discountPrice?: number | null;
  priceUnit: string;
  travelersLabel: string;
  travelerOptions: {
    value: number;
    label: string;
    total: number;
  }[];
  totalLabel: string;
  totalNote: string;
  currency: string;
  reserve: HomepageCta;
  inquire: HomepageCta;
  whyTitle: string;
  whyItems: {
    label: string;
    icon: string;
  }[];
  custom: {
    title: string;
    phone: string;
    phoneHref: string;
    guide: {
      name: string;
      role: string;
      avatar: string;
    };
  };
};

export type ItineraryDay = {
  day: string;
  title: string;
  description: string;
  meals: string;
  accommodation: string;
};

export type ItineraryDetail = {
  title: string;
  days: ItineraryDay[];
};

export type ItineraryInclusions = {
  title: string;
  included: string[];
  excluded: string[];
};

export type ItineraryPackingGroup = {
  title: string;
  icon: string;
  items: string[];
};

export type ItineraryPacking = {
  title: string;
  description: string;
  groups: ItineraryPackingGroup[];
};

export type ItineraryAdditionalInfo = {
  title: string;
  subtitle: string;
  description: string;
  tips: string[];
};

export type ItineraryRelated = HomepageJourneys;

export type Itinerary = {
  slug: string;
  title: string;
  image: string;
  hero?: ItineraryHero;
  tripFacts?: ItineraryTripFacts;
  overview?: ItineraryOverview;
  detailItinerary?: ItineraryDetail;
  inclusions?: ItineraryInclusions;
  packing?: ItineraryPacking;
  booking?: ItineraryBooking;
  additionalInfo?: ItineraryAdditionalInfo;
  faqs?: FaqItem[];
  related?: ItineraryRelated;
};

const USE_MOCK_DATA = true;

const MOCK_ITINERARIES: Itinerary[] = [
  {
    slug: "yoga-meditation-retreat-ghandruk",
    title: "2 Nights 3 Days Yoga & Meditation Retreat in Ghandruk",
    image: "/images/itinerary/hero-1.jpg",
    hero: {
      back: { label: "Back", href: "/yoga-meditation-spirituality" },
      eyebrow: "Yoga, Meditation & Spirituality,",
      title: "2 Nights 3 days yoga & meditation retreat in ghandruk",
      description:
        "Want to reconnect with yourself in the Himalayas? Experience a 3-day mindful sanctuary high in the Annapurna foothills with ancient stone alleys, sunrise pranayama, singing bowl resonance, and warm Gurung hospitality.",
      images: [
        {
          src: "/images/itinerary/hero-1.jpg",
          alt: "Woman meditating on a yoga mat",
        },
        {
          src: "/images/itinerary/hero-2.jpg",
          alt: "Meditation in a quiet living room",
        },
        {
          src: "/images/itinerary/hero-3.jpg",
          alt: "Group stretching in a yoga class",
        },
        {
          src: "/images/itinerary/hero-4.jpg",
          alt: "Outdoor group yoga session",
        },

      ],
      download_href: null,
    },
    tripFacts: {
      tag: "Trip Facts",
      items: [
        { label: "Duration", value: "12D / 11N", icon: "/images/trip-facts/duration.svg" },
        { label: "Route", value: "Kathmandu • Gandaki", icon: "/images/trip-facts/route.svg" },
        { label: "Activity", value: "Wellness & Rafting", icon: "/images/trip-facts/activity.svg" },
        { label: "Accommodations", value: "Tents & Homestay", icon: "/images/trip-facts/accommodations.svg" },
        { label: "Meals", value: "All Meals (B, L, D)", icon: "/images/trip-facts/meals.svg" },
        { label: "Difficulty", value: "Moderate Grade", icon: "/images/trip-facts/difficulty.svg" },
      ],
    },
    overview: {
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
    },
    booking: {
      priceLabel: "Starting from",
      price: 290,
      // discountPrice: 250,
      priceUnit: "USD / Person",
      travelersLabel: "Number of Travelers",
      travelerOptions: [
        { value: 1, label: "1 pax - USD 290", total: 290 },
        { value: 2, label: "2 pax - USD 580", total: 580 },
        { value: 3, label: "3 pax - USD 870", total: 870 },
        { value: 4, label: "4 pax - USD 1,160", total: 1160 },
      ],
      totalLabel: "Estimated Trip Total",
      totalNote: "Inclusive of ACAP permits & taxes",
      currency: "USD",
      reserve: { label: "Reserve Retreat Space", href: "/contact" },
      inquire: { label: "Inquire Trail Guide", href: "/contact" },
      whyTitle: "Why Travel With Us?",
      whyItems: [
        { label: "Expert local guides", icon: "/images/booking/guides.svg" },
        { label: "Safe and secure journeys", icon: "/images/booking/safe.svg" },
        { label: "Trips made for you", icon: "/images/booking/tailored.svg" },
        {
          label: "Support throughout your journey",
          icon: "/images/booking/support.svg",
        },
      ],
      custom: {
        title: "Need custom dates?",
        phone: "+977 1 4700000",
        phoneHref: "tel:+97714700000",
        guide: {
          name: "Acharya Pasang Gurung",
          role: "Lead Mindfulness & Sound Master",
          avatar: "/images/booking/guide.jpg",
        },
      },
    },
    detailItinerary: {
      title: "Detail Itinerary",
      days: [
        {
          day: "Day 01",
          title: "Arrival in Ghandruk",
          description:
            "Start your retreat journey with a picturesque drive to Ghandruk through lush hills, terraced farms, and mountain villages. After reaching the destination, check in at the place where you are staying and get settled down there. Practice some yoga, followed by breathing or singing bowl meditation. In the evening, spend time walking around the village in the calm environment of the mountains before heading for dinner and sleep.",
          meals: "All Meals (B, L, D)",
          accommodation: "Tents & Homestay",
        },
        {
          day: "Day 02",
          title: "A Full Day of Yoga, Meditation, and Cultural Exploration in Ghandruk",
          description:
            "Begin the day with sunrise yoga and pranayama, followed by a guided cultural walk through the stone alleys of Ghandruk.",
          meals: "All Meals (B, L, D)",
          accommodation: "Gurung Homestay",
        },
        {
          day: "Day 03",
          title: "Sunrise Meditation and Departure",
          description:
            "Greet the Annapurna range with a final sunrise meditation, then enjoy breakfast before the drive back to Pokhara.",
          meals: "Breakfast (B)",
          accommodation: "N/A",
        },
        {
          day: "Day 04",
          title: "Arrival in Ghandruk",
          description: "Greet the Annapurna range with a final sunrise meditation, then enjoy breakfast before the drive back to Pokhara.",
          meals: "All Meals (B, L, D)",
          accommodation: "Tents & Homestay",
        },
        {
          day: "Day 05",
          title: "Arrival in Ghandruk",
          description: "Greet the Annapurna range with a final sunrise meditation, then enjoy breakfast before the drive back to Pokhara.",
          meals: "All Meals (B, L, D)",
          accommodation: "Tents & Homestay",
        },
        {
          day: "Day 06",
          title: "Arrival in Ghandruk",
          description: "Greet the Annapurna range with a final sunrise meditation, then enjoy breakfast before the drive back to Pokhara.",
          meals: "All Meals (B, L, D)",
          accommodation: "Tents & Homestay",
        },
      ],
    },
    inclusions: {
      title: "What's included & what's not included",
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
    },
    packing: {
      title: "Packing Essentials for Your Himalayan Wellness Trek",
      description:
        "Packing smartly for the Wellness Retreat allows you to be comfortable during the trek while making space for rest and wellness practices. The trail will take you through forest paths, stone staircases, mountain villages, and elevated viewing spots where the temperature and weather might vary from morning till afternoon. Packing light clothes, comfortable shoes, and trekking gear makes the walk easy and prepares you for cooler mornings and warmer afternoons and the possibility of rain. As the retreat also comprises yoga, mindfulness exercises, and singing bowl experiences, bring some of your wellness stuff along with the trekking gear. Bellow mentioned is the basic list we have curated for you to help pack:",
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
    },
    additionalInfo: {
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
    },
    faqs: [
      {
        question: "What wildlife can I see during a Chitwan safari?",
        answer:
          "During safari in Chitwan, you may encounter one-horned rhinoceros, spotted deer, wild boars, monkeys, and a variety of bird species. Chitwan National Park is also home to Bengal tigers, leopards, sloth bears, and other elusive animals. Wildlife sightings are never guaranteed, as animals move freely through their natural habitats.",
      },
      {
        question: "Can beginners participate in the Chitwan jungle walk and jeep safari?",
        answer: "During safari in Chitwan, you may encounter one-horned rhinoceros, spotted deer, wild boars, monkeys, and a variety of bird species. Chitwan National Park is also home to Bengal tigers, leopards, sloth bears, and other elusive animals. Wildlife sightings are never guaranteed, as animals move freely through their natural habitats.",
      },
      {
        question: "Is Chitwan suitable for birdwatching and nature photography?",
        answer: "During safari in Chitwan, you may encounter one-horned rhinoceros, spotted deer, wild boars, monkeys, and a variety of bird species. Chitwan National Park is also home to Bengal tigers, leopards, sloth bears, and other elusive animals. Wildlife sightings are never guaranteed, as animals move freely through their natural habitats.",
      },
      {
        question: "Is a jungle walk safe for visitors?",
        answer: "During safari in Chitwan, you may encounter one-horned rhinoceros, spotted deer, wild boars, monkeys, and a variety of bird species. Chitwan National Park is also home to Bengal tigers, leopards, sloth bears, and other elusive animals. Wildlife sightings are never guaranteed, as animals move freely through their natural habitats.",
      },
    ],
    related: {
      eyebrow: "",
      title: ["You May Also Like"],
      description: "",
      items: [
        {
          title: "Nagarkot Sunrise & Himalayan Ridge Hike",
          image: "/images/journeys/nagarkot.jpg",
          description:
            "Watch the sun rise over the Himalayas and follow a gentle ridge trail through villages and pine forest.",
          duration: "1 Day",
          level: "Easy",
          level_icon: "/images/easy.svg",
          href: "/experiences/nagarkot-sunrise-hike",
        },
        {
          title: "Shivapuri Forest & Monastery Nature Walk",
          image: "/images/journeys/shivapuri.jpg",
          description:
            "Walk quiet forest trails in Shivapuri National Park and spend peaceful moments at a hilltop monastery.",
          duration: "2 Days",
          level: "Moderate",
          level_icon: "/images/moderate.svg",
          href: "/experiences/shivapuri-nature-walk",
        },
        {
          title: "Pokhara Serenity Wellness Escape",
          image: "/images/journeys/pokhara.jpg",
          description:
            "Slow down by Phewa Lake with yoga, gentle walks, and restful days framed by Annapurna views.",
          duration: "4 Days",
          level: "Mindful",
          level_icon: "/images/mindful.svg",
          href: "/experiences/pokhara-wellness-escape",
        },
        {
          title: "Kathmandu Himalayan Yoga & Sound Retreat",
          image: "/images/journeys/kathmandu.jpg",
          description:
            "Reconnect with yoga, meditation, and sound healing in a calm retreat setting near Kathmandu.",
          duration: "8 Days",
          level: "Meditation",
          level_icon: "/images/meditation.svg",
          href: "/experiences/kathmandu-yoga-sound-retreat",
        },
      ],
    },
  },
];

export async function getItineraryBySlug(
  slug: string,
): Promise<Itinerary | null> {
  if (USE_MOCK_DATA) {
    return MOCK_ITINERARIES.find((item) => item.slug === slug) ?? null;
  }

  try {
    const response = await fetch(`${API_ENDPOINTS.itinerary}/${slug}`, {
      cache: "no-store",
    });

    if (!response.ok) return null;

    const payload = (await response.json()) as {
      success: boolean;
      data: Itinerary;
    };

    return payload.success ? payload.data : null;
  } catch {
    return null;
  }
}

export async function getAllItinerarySlugs(): Promise<string[]> {
  if (USE_MOCK_DATA) {
    return MOCK_ITINERARIES.map((item) => item.slug);
  }

  try {
    const response = await fetch(API_ENDPOINTS.itinerary, {
      cache: "no-store",
    });

    if (!response.ok) return [];

    const payload = (await response.json()) as {
      success: boolean;
      data: Pick<Itinerary, "slug">[];
    };

    return payload.success ? payload.data.map((item) => item.slug) : [];
  } catch {
    return [];
  }
}