import type { HomepageCta, HomepageTestimonials } from "./homepage";

export type ServiceHero = {
  title: string | string[];
  description?: string;
  cta: HomepageCta;
  image: string;
  image_alt: string;
};

export type ServiceIntro = {
  title: string;
  paragraphs: string[];
  image: string;
  image_alt: string;
};

export type ServiceTrips = {
  eyebrow: string;
  title: string[];
  description: string;
  items: {
    title: string;
    image: string;
    duration: string;
    level: string;
    level_icon: string;
    tags: string[];
    price: number;
    href: string;
  }[];
};

export type ServiceGuides = {
  title: string | string[];
  description: string;
  items: {
    name: string;
    role: string;
    bio: string;
    image: string;
  }[];
};

export type ServiceActivities = {
  eyebrow: string;
  title: string[];
  description: string;
  image: string;
  image_alt: string;
  items: {
    title: string;
    description: string;
  }[];
};

export type ServiceTestimonials = HomepageTestimonials;

export type Service = {
  slug: string;
  title: string;
  image: string;
  hero?: ServiceHero;
  intro?: ServiceIntro;
  trips?: ServiceTrips;
  activities?: ServiceActivities;
  guides?: ServiceGuides;
  testimonials?: ServiceTestimonials;
};

const MOCK_SERVICES: Service[] = [
  {
    slug: "day-hikes-nature-walks",
    title: "Day Hikes & Nature Walks",
    image: "/images/experiences/day-hikes.jpg",
  },
  {
    slug: "nature-cultural-experiences",
    title: "Nature & Cultural Experiences",
    image: "/images/experiences/cultural.jpg",
  },
  {
    slug: "wellness-treks-journeys",
    title: "Wellness Treks & Journeys",
    image: "/images/experiences/wellness-treks.jpg",
  },
  {
    slug: "weekend-wellness-retreats",
    title: "Weekend Wellness Retreats",
    image: "/images/experiences/weekend-retreats.jpg",
  },
  {
    slug: "yoga-meditation-spirituality",
    title: "Yoga, Meditation & Spirituality",
    image: "/images/experiences/yoga.jpg",
  },
  {
    slug: "ayurveda-sound-healing",
    title: "Ayurveda & Sound Healing",
    image: "/images/experiences/sound-healing.jpg",
  },
];

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  return MOCK_SERVICES.find((item) => item.slug === slug) ?? null;
}

export async function getAllServiceSlugs(): Promise<string[]> {
  return MOCK_SERVICES.map((item) => item.slug);
}
