import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { Itinerary } from "@/lib/api/itinerary";
import { decodeHtml } from "@/lib/utils";
import { ItineraryHeroGallery } from "@/modules/shared/components/itinerary/itinerary-hero-gallery";

// Static Version: not in the API, and the buttons don't do anything yet
const ACTIONS = [
  { name: "download", label: "Download itinerary" },
  { name: "heart", label: "Save to favorites" },
  { name: "share", label: "Share this trip" },
];

interface ItineraryHeroSectionProps {
  data: Itinerary;
}

export function ItineraryHeroSection({ data }: ItineraryHeroSectionProps) {
  const { banner } = data;
  const title = decodeHtml(data.title);

  // Use the featured image when the banner has no photos
  const photos = banner.images.length ? banner.images : [data.featured_image];
  const images = photos
    .filter((src) => src !== null)
    .slice(0, 4)
    .map((src, index) => ({ src, alt: `${title} - photo ${index + 1}` }));

  return (
    <section id="itinerary-hero" className="itinerary-hero__section">
      <div className="container-med">
        <div className="itinerary-hero__top">
          <Reveal>
            {/* Static Version: not in the API */}
            <Link href="/#experiences" className="itinerary-hero__back">
              <Image
                src="/images/itinerary/back.svg"
                alt="Back arrow"
                aria-hidden="true"
                width={12}
                height={10}
              />
              <span>Back</span>
            </Link>
          </Reveal>

          <div className="itinerary-hero__head">
            <SectionHeading
              as="h1"
              align="left"
              eyebrow={banner.mini_title ?? undefined}
              title={title}
              description={banner.short_description ?? undefined}
              inlineTitle
              className="max-w-[750px] mb-0!"
            />

            <Reveal className="itinerary-hero__actions" delay={250}>
              {ACTIONS.map(({ name, label }) => (
                <button
                  key={name}
                  type="button"
                  className="itinerary-hero__action"
                  aria-label={label}
                >
                  <Image
                    src={`/images/itinerary/${name}.svg`}
                    alt={`${label} icon`}
                    aria-hidden="true"
                    width={18}
                    height={16}
                  />
                </button>
              ))}
            </Reveal>
          </div>
        </div>

        <ItineraryHeroGallery images={images} />
      </div>
    </section>
  );
}
