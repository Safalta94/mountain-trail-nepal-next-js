"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { Fancybox } from "@fancyapps/ui/dist/fancybox/";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import { Reveal } from "@/components/ui/reveal";
import type { ItineraryHero } from "@/lib/api/itinerary";

interface ItineraryHeroGalleryProps {
  images: ItineraryHero["images"];
}

export function ItineraryHeroGallery({ images }: ItineraryHeroGalleryProps) {
  const [main, ...thumbs] = images;

  const openLightbox = (startIndex: number) => {
    Fancybox.show(
      images.map((image) => ({
        src: image.src,
        type: "image" as const,
        caption: image.alt,
      })),
      { startIndex },
    );
  };

  if (!main) return null;

  return (
    <Reveal>
      <div className="itinerary-hero__gallery" data-count={images.length}>
        {/* Large image */}
        <div className="itinerary-hero__image itinerary-hero__image--main">
          <button
            type="button"
            className="itinerary-hero__image-btn"
            onClick={() => openLightbox(0)}
            aria-label={`View full screen: ${main.alt}`}
          >
            <Image
              src={main.src}
              alt={main.alt}
              fill
              priority
              sizes="(min-width: 1024px) 844px, 100vw"
            />
          </button>
        </div>

        {/* Stacked thumbnails */}
        {thumbs.length > 0 && (
          <div
            className="itinerary-hero__side"
            style={{ "--thumbs": thumbs.length } as CSSProperties}
          >
            {thumbs.map((image, i) => (
              <div
                key={image.src}
                className="itinerary-hero__image itinerary-hero__image--thumb"
              >
                <button
                  type="button"
                  className="itinerary-hero__image-btn"
                  onClick={() => openLightbox(i + 1)}
                  aria-label={`View full screen: ${image.alt}`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 269px, 33vw"
                  />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}