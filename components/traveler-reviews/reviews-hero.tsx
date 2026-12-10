"use client";

import { useState } from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/layouts/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import type { TravelerReviewsHero } from "@/lib/api/traveler-reviews";

const PLAY_ICON = "/images/reviews/play.svg";

const FALLBACK_HERO: TravelerReviewsHero = {
  title: ["Every journey", "has a story to tell"],
  description:
    "Discover the experiences, memories, and special moments shared by travelers who explored Nepal with Mountain Trail.",
  cta: { label: "Explore Our Experiences", href: "/#experiences" },
  image: "/images/blog/blog-hero.jpg",
  image_alt: "Traveler hiking through a pine forest in Nepal",
  video: "https://www.youtube.com/watch?v=HjogNF4JbYk",
  stats: [
    {
      value: "5.0/5",
      label: "Traveler Rating",
      caption: "Based on verified reviews",
    },
    {
      value: "100+",
      label: "Happy Travelers",
      caption: "Total travelers served",
    },
  ],
};

function getYouTubeEmbedUrl(url: string) {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/,
  );
  return match
    ? `https://www.youtube.com/embed/${match[1]}?autoplay=1&rel=0`
    : null;
}

interface ReviewsHeroSectionProps {
  hero?: TravelerReviewsHero;
}

export function ReviewsHeroSection({
  hero = FALLBACK_HERO,
}: ReviewsHeroSectionProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const video = hero.video;
  const embedUrl = video ? getYouTubeEmbedUrl(video) : null;

  return (
    <section
      id="reviews-hero"
      className="service-hero__section reviews-hero__section"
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

      <div className="container">
        <div className="service-hero__inner">
          <div className="service-hero__text">
            <SectionHeading
              as="h1"
              align="left"
              title={hero.title}
              description={hero.description}
              className="max-w-[600px] mb-0!"
              descriptionClassName="mt-6! md:mt-4!"
            />

            <Reveal delay={250}>
              <Button href={hero.cta.href}>{hero.cta.label}</Button>
            </Reveal>
          </div>

          <Reveal className="service-hero__image" delay={150}>
            <Image
              src={hero.image}
              alt={hero.image_alt}
              fill
              priority
              sizes="(min-width: 1024px) 523px, 100vw"
            />

            {isPlaying && video ? (
              embedUrl ? (
                <iframe
                  src={embedUrl}
                  title={hero.image_alt}
                  className="reviews-hero__video"
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <video
                  src={video}
                  poster={hero.image}
                  className="reviews-hero__video"
                  autoPlay
                  controls
                  playsInline
                />
              )
            ) : (
              <>
                {video && (
                  <button
                    type="button"
                    aria-label="Play traveler video"
                    className="reviews-hero__play"
                    onClick={() => setIsPlaying(true)}
                  >
                    <Image
                      src={PLAY_ICON}
                      alt="Play icon"
                      aria-hidden="true"
                      width={60}
                      height={60}
                    />
                  </button>
                )}

                <div className="reviews-hero__stats">
                  {hero.stats.map((stat) => (
                    <div key={stat.value} className="reviews-hero__stat">
                      <p className="reviews-hero__stat-value">{stat.value}</p>
                      <div className="reviews-hero__stat-text">
                        <p className="reviews-hero__stat-label">{stat.label}</p>
                        <p className="reviews-hero__stat-caption">
                          {stat.caption}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}