import { AboutHeroSection } from "@/components/Aboutpage/our-story";
import { TestimonialsSection } from "@/components/Homepage/testimonials-section";
import { WhyTravelSection } from "@/components/Homepage/why-travel-section";
import type { AboutHero } from "@/lib/api/about";
import type {
  HomepageTestimonials,
  HomepageWhyTravel,
} from "@/lib/api/homepage";

// Static Version: not in the API
const HERO: AboutHero = {
  title: ["More than a journey,", "it’s a way to reconnect"],
  description:
    "Mountain Trail brings together wellness, nature, culture, and adventure to create meaningful experiences in the heart of Nepal.",
  cta: { label: "Explore All Experiences", href: "/experiences" },
  image: "/images/blog/blog-hero.jpg",
  image_alt: "Hiker walking along a pine forest trail",
};

interface WhyChooseUsSectionProps {
  reasons?: HomepageWhyTravel;
  testimonials?: HomepageTestimonials;
}

export function WhyChooseUsSection({
  reasons,
  testimonials,
}: WhyChooseUsSectionProps) {
  return (
    <>
      <AboutHeroSection hero={HERO} />
      <WhyTravelSection data={reasons} />
      <TestimonialsSection data={testimonials} />
    </>
  );
}
