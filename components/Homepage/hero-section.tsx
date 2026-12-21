import { Fragment } from "react";
import { SearchForm } from "@/components/ui/search-form";
import { Reveal } from "@/components/ui/reveal";
import { LettersSlideUp } from "@/components/ui/letters-slide-up";
import BannerVideo from "@/modules/shared/components/homepage/banner-video";
import type { HomepageBanner } from "@/lib/api/homepage";

// Static Version: used only when the CMS has no banner video or image
const FALLBACK_IMAGE = "/images/banner.jpg";
const FALLBACK_VIDEO = "/images/hero-bg.mp4";

const SEARCH_PLACEHOLDERS = [
  "retreats, treks and quiet places to stay",
  "your Wellness Trip",
  "a Yoga Retreat in Pokhara",
  "Himalayan Trekking Adventures",
  "Quiet Stays near Bandipur",
  "your Annapurna Circuit",
  "Meditation & Mindfulness Escapes",
];

const BADGES = [
  { alt: "5.0 Google rating", modifier: "rating" },
  { alt: "Certified wilderness and yoga guides", modifier: "certification" },
];

interface BannerSectionProps {
  data?: HomepageBanner;
}

export function BannerSection({ data }: BannerSectionProps) {
  if (!data) return null;

  const titleLines = data.banner_title.trim().split(/(?<=[.!?])\s+/);
  const badges = data.banner_review_details || [];

  return (
    <section className="banner__section">
      <BannerVideo
        video={data.banner_video || FALLBACK_VIDEO}
        poster={data.banner_image || FALLBACK_IMAGE}
      />

      <div className="banner__content">
        <div className="container banner__container">
          <div className="banner__main">
            <div className="banner__inner">
              <LettersSlideUp as="h1">
                {titleLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </LettersSlideUp>

              <Reveal delay={150}>
                <div className="banner__search">
                  <SearchForm placeholders={SEARCH_PLACEHOLDERS} />
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={300}>
            <div className="banner__trust">
              {badges.map((badge, i) => (
                <Fragment key={badge.brd_image}>
                  {i > 0 && <div className="banner__divider" aria-hidden="true" />}
                  <img
                    src={badge.brd_image}
                    alt={BADGES[i]?.alt ?? ""}
                    className={`banner__trust-img banner__trust-img--${BADGES[i]?.modifier ?? "rating"}`}
                  />
                </Fragment>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
