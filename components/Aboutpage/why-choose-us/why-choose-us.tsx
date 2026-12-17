import { AboutHeroSection } from "@/components/Aboutpage/our-story";
import { TestimonialsSection } from "@/components/Homepage/testimonials-section";
import { WhyTravelSection } from "@/components/Homepage/why-travel-section";
import type { AboutHero } from "@/lib/api/about";
import type {
  HomepageTestimonials,
  HomepageWhyTravel,
} from "@/lib/api/homepage";

const FALLBACK_HERO: AboutHero = {
  title: ["More than a journey,", "it’s a way to reconnect"],
  description:
    "Mountain Trail brings together wellness, nature, culture, and adventure to create meaningful experiences in the heart of Nepal.",
  cta: { label: "Explore All Experiences", href: "/experiences" },
  image: "/images/blog/blog-hero.jpg",
  image_alt: "Hiker walking along a pine forest trail",
};

const QUOTE =
  "<p>“The hiking experience was incredible! Beautiful mountain views, friendly local guides, and a perfectly organized journey. It was exactly the peaceful escape I needed.”</p>";

const FALLBACK_TESTIMONIALS: HomepageTestimonials = {
  mini_title: "Stories from our travelers",
  main_title: "Every journey has a story",
  short_content:
    "Hear from travelers who have experienced Nepal through our nature, wellness, and adventure journeys.",
  testimonials: [1, 2, 3, 1].map((n, index) => ({
    id: index,
    title: "Daniel Wilson",
    content: QUOTE,
    featured_image: `/images/testimonials/avatar-${n}.jpg`,
    review_star: 4.5,
    address: "United Kingdom · Yoga & Wellness Retreat",
  })),
};

interface WhyChooseUsSectionProps {
  hero?: AboutHero;
  reasons?: HomepageWhyTravel;
  testimonials?: HomepageTestimonials;
}

export function WhyChooseUsSection({
  hero = FALLBACK_HERO,
  reasons,
  testimonials = FALLBACK_TESTIMONIALS,
}: WhyChooseUsSectionProps) {
  return (
    <>
      <AboutHeroSection hero={hero} />
      <WhyTravelSection data={reasons} />
      <TestimonialsSection data={testimonials} />
    </>
  );
}
