"use client";

import { useState } from "react";
import { CmsImage } from "@/components/ui/cms-image";
import Image from "next/image";
import { SectionHeading } from "@/components/layouts/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import type {
  TravelerReviewsHero,
  TravelerReviewsPage,
} from "@/lib/api/traveler-reviews";
import { getLink } from "@/lib/utils";

const PLAY_ICON = "/images/reviews/play.svg";

// Static Version: shown when the CMS can't be reached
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

function getYouTubeId(url: string) {
  return (
    url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/,
    )?.[1] ?? null
  );
}

/** Builds the hero from the CMS page (the same fields as the other CMS pages). */
function getHero(page: TravelerReviewsPage | null): TravelerReviewsHero {
  if (!page) return FALLBACK_HERO;

  return {
    title: page.page_title || FALLBACK_HERO.title,
    description: page.content.replace(/<\/?p>/g, "").trim() || undefined,
    cta: {
      label: page.button_text_1 || FALLBACK_HERO.cta.label,
      href: getLink(page.click_link_1?.trim() ?? "", FALLBACK_HERO.cta.href),
    },
    // No photo: CmsImage shows the fallback image
    image: page.featured_image || "",
    // The title is the heading next to the image
    image_alt: "",
    video: page.banner_video || undefined,
    stats: (page.banner_extra_details || []).map((detail) => ({
      value: detail.rev_review_number,
      label: detail.rev_title,
      caption: detail.rev_short_content,
    })),
  };
}

interface ReviewsHeroSectionProps {
  page: TravelerReviewsPage | null;
}

export function ReviewsHeroSection({ page }: ReviewsHeroSectionProps) {
  const hero = getHero(page);
  const [isPlaying, setIsPlaying] = useState(false);

  const video = hero.video;
  const youTubeId = video ? getYouTubeId(video) : null;
  const embedUrl = youTubeId
    ? `https://www.youtube.com/embed/${youTubeId}?autoplay=1&rel=0`
    : null;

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
            {/* No featured image: use the video's thumbnail instead */}
            {!hero.image && video && !youTubeId ? (
              // "#t=0.1" makes the browser show the first frame (Safari too)
              <video
                src={`${video}#t=0.1`}
                className="absolute inset-0 size-full object-cover"
                preload="metadata"
                muted
                playsInline
                aria-hidden="true"
                tabIndex={-1}
              />
            ) : (
              <CmsImage
                src={
                  hero.image ||
                  (youTubeId
                    ? `https://i.ytimg.com/vi/${youTubeId}/hqdefault.jpg`
                    : "")
                }
                alt={hero.image_alt}
                fill
                priority
                // The YouTube thumbnail is not on the CMS image host
                unoptimized={!hero.image && !!youTubeId}
                sizes="(min-width: 1024px) 523px, 100vw"
              />
            )}

            {isPlaying && video ? (
              embedUrl ? (
                <iframe
                  src={embedUrl}
                  title="Traveler video"
                  className="reviews-hero__video"
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <video
                  src={video}
                  poster={hero.image || undefined}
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

                {/* Nothing filled in the CMS: hide the stats box */}
                {hero.stats.length > 0 && (
                  <div className="reviews-hero__stats">
                    {hero.stats.map((stat) => (
                      <div key={stat.label} className="reviews-hero__stat">
                        <p className="reviews-hero__stat-value">{stat.value}</p>
                        <div className="reviews-hero__stat-text">
                          <p className="reviews-hero__stat-label">
                            {stat.label}
                          </p>
                          <p className="reviews-hero__stat-caption">
                            {stat.caption}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}