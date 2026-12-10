import Image from "next/image";
import Link from "next/link";
import { CornerDownLeft } from "lucide-react";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { BlogHero } from "@/lib/api/single-blog";

const FALLBACK_HERO: BlogHero = {
  category: "Adventure & Hiking",
  date: "May 15",
  title: ["7 UNESCO World", "Heritage Sights of", "Kathmandu"],
  description:
    "Explore travel guides, wellness tips, local stories, and inspiring experiences to help you discover a more meaningful side of Nepal.",
  image: "/images/single-blog/unesco-sights.jpg",
  image_alt: "Hiker walking along a stone trail in the Nepal hills",
};

interface SingleBlogHeroProps {
  hero?: BlogHero;
  backHref?: string;
}

export function SingleBlogHero({
  hero = FALLBACK_HERO,
  backHref = "/blogs",
}: SingleBlogHeroProps) {
  return (
    <Section
      id="single-blog-hero"
      className="single-blog-hero__section"
    >
      <div className="service-hero__pattern">
        <Image
          src="/images/services/hero-pattern.svg"
          alt="Decorative pattern"
          aria-hidden="true"
          width={342}
          height={342}
        />
      </div>

      <div className="single-blog-hero__inner">
        <div className="single-blog-hero__text">
          <Link href={backHref} className="single-blog-hero__back">
            <CornerDownLeft aria-hidden="true" size={16} strokeWidth={1.6} />
            Back
          </Link>

          <div className="single-blog-hero__meta">
            <span className="single-blog-hero__category">{hero.category}</span>
            <span
              className="single-blog-hero__date"
              dangerouslySetInnerHTML={{ __html: hero.date }}
            />
          </div>

          <SectionHeading
            as="h1"
            align="left"
            title={hero.title}
            description={hero.description}
            className="max-w-[600px] mb-0!"
            descriptionClassName="mt-8!"
          />
        </div>

        <Reveal className="single-blog-hero__image" delay={150}>
          <Image
            src={hero.image}
            alt={hero.image_alt}
            fill
            priority
            sizes="(min-width: 1024px) 523px, 100vw"
          />
        </Reveal>
      </div>
    </Section>
  );
}