import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { Itinerary } from "@/lib/api/itinerary";
import { ItineraryHeroGallery } from "@/modules/shared/components/itinerary/itinerary-hero-gallery";

interface ItineraryHeroSectionProps {
  data: Pick<Itinerary, "title" | "banner" | "featured_image">;
}

export function ItineraryHeroSection({ data }: ItineraryHeroSectionProps) {
  const { banner } = data;
  // Use the featured image when the banner has no photos, and a static
  // photo when there is none at all (the gallery should never be blank)
  const photos = (
    banner.images.length ? banner.images : [data.featured_image]
  ).filter((src) => src !== null);
  const images = (photos.length ? photos : ["/images/banner.jpg"])
    .slice(0, 4)
    .map((src, index) => ({ src, alt: `Photo ${index + 1}` }));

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
              title={data.title}
              description={banner.short_description ?? undefined}
              inlineTitle
              className="max-w-[750px] mb-0!"
            />
          </div>
        </div>

        <ItineraryHeroGallery images={images} />
      </div>
    </section>
  );
}
