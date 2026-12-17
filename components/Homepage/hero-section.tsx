import { getImageProps } from "next/image";
import { SearchForm } from "@/components/ui/search-form";
import { Reveal } from "@/components/ui/reveal";
import type { HomepageHero } from "@/lib/api/homepage";
import { LettersSlideUp } from "@/components/ui/letters-slide-up";


import BannerVideo from "@/modules/shared/components/homepage/banner-video";

const FALLBACK_IMAGE = "/images/banner.jpg";
const FALLBACK_VIDEO = "/images/hero-bg.mp4";



const TRUST_BADGES = {
  rating: {
    light: "/images/rating.png",
    dark: "/images/rating-dark.png",
    width: 218,
    height: 60,
  },
  certification: {
    light: "/images/certification.png",
    dark: "/images/certification-dark.png",
    width: 198,
    height: 37,
  },
};

type TrustBadgeProps = (typeof TRUST_BADGES)[keyof typeof TRUST_BADGES] & {
  alt: string;
  className: string;
};

function TrustBadge({ light, dark, width, height, alt, className }: TrustBadgeProps) {
  const common = { width, height, sizes: `${width}px` };
  const {
    props: { srcSet: lightSrcSet },
  } = getImageProps({ ...common, src: light, alt: "" });
  const { props: imgProps } = getImageProps({ ...common, src: dark, alt });

  return (
    <picture>
      <source
        media="(min-width: 568px)"
        srcSet={lightSrcSet}
        sizes={common.sizes}
        width={width}
        height={height}
      />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img {...imgProps} className={className} />
    </picture>
  );
}

/** Phrases the search bar rotates through (after the API placeholder). */
const SEARCH_PLACEHOLDERS = [
  "your Wellness Trip",
  " a Yoga Retreat in Pokhara",
  " Himalayan Trekking Adventures",
  " Quiet Stays near Bandipur",
  " your Annapurna Circuit",
  " Meditation & Mindfulness Escapes",
];

const FALLBACK_HERO: HomepageHero = {
  section_type: "hero",
  heading: "Discover Nepal.",
  sub_heading: "Reconnect with yourself.",
  search_placeholder: "retreats, treks and quiet places to stay",
  banner_image: FALLBACK_IMAGE,
  banner_video: FALLBACK_VIDEO,
  rating: {
    title: "5.0 Google Rating",
    subtitle: "(140+ Authentic Reviews)",
  },
  certification: {
    title: "Certified Wilderness",
    subtitle: "& Yoga Guides",
  },
};

interface BannerSectionProps {
  hero?: HomepageHero;
}

export function BannerSection({ hero = FALLBACK_HERO }: BannerSectionProps) {
  const image = hero.banner_image || FALLBACK_IMAGE;
  const video = hero.banner_video || FALLBACK_VIDEO;
  const { rating, certification } = hero;

  return (
    <section className="banner__section">
      <BannerVideo video={video} poster={image} />

      <div className="banner__content">
        <div className="container banner__container">
          <div className="banner__main">
            <div className="banner__inner">
              <LettersSlideUp as="h1">
              <span>{hero.heading}</span>
              <span>{hero.sub_heading}</span>
            </LettersSlideUp>

              <Reveal delay={150}>
                <div className="banner__search">
                  <SearchForm
                    placeholder={hero.search_placeholder}
                    placeholders={[hero.search_placeholder, ...SEARCH_PLACEHOLDERS]}
                  />
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={300}>
            <div className="banner__trust">
              <TrustBadge
                {...TRUST_BADGES.rating}
                alt={`${rating.title} ${rating.subtitle}`}
                className="banner__trust-img banner__trust-img--rating"
              />

              <div className="banner__divider" aria-hidden="true" />

              <TrustBadge
                {...TRUST_BADGES.certification}
                alt={`${certification.title} ${certification.subtitle}`}
                className="banner__trust-img banner__trust-img--certification"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}