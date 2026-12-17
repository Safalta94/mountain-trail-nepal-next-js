import { PageHero } from "@/components/ui/page-hero";
import type { BlogHero } from "@/lib/api/blog";

const FALLBACK_HERO: BlogHero = {
  title: ["Stories, ideas & inspiration", "for your next journey"],
  description:
    "Explore travel guides, wellness tips, local stories, and inspiring experiences to help you discover a more meaningful side of Nepal.",
  cta: { label: "Explore Latest Stories", href: "#articles" },
  image: "/images/blog/blog-hero.jpg",
  image_alt: "Hiker walking along a forest trail towards the mountains",
};

interface BlogHeroSectionProps {
  hero?: BlogHero;
}

export function BlogHeroSection({ hero = FALLBACK_HERO }: BlogHeroSectionProps) {
  return <PageHero id="blog-hero" hero={hero} />;
}
