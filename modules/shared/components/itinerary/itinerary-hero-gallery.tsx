"use client";

import type { CSSProperties } from "react";
import { CmsImage } from "@/components/ui/cms-image";
import Image from "next/image";
import { Fancybox } from "@fancyapps/ui/dist/fancybox/";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import { Reveal } from "@/components/ui/reveal";

interface ItineraryHeroGalleryProps {
  images: { src: string; alt: string }[];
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

  // Rendered twice: on the main image below 640px, where the thumbnails are
  // too narrow for it, and on the last thumbnail from 640px up. CSS hides one.
  const viewAllButton = (modifier: string) => (
    <button
      type="button"
      className={`itinerary-hero__view-all ${modifier}`}
      onClick={() => openLightbox(0)}
    >
      <Image
        src="/images/itinerary/gallery.svg"
        alt=""
        aria-hidden="true"
        width={19}
        height={17}
      />
      <span>View all photos</span>
    </button>
  );

  return (
    <Reveal>
      <div className="itinerary-hero__gallery" data-count={images.length}>
        <div className="itinerary-hero__image itinerary-hero__image--main">
          <button
            type="button"
            className="itinerary-hero__image-btn"
            onClick={() => openLightbox(0)}
            aria-label={`View full screen: ${main.alt}`}
          >
            <CmsImage
              src={main.src}
              alt={main.alt}
              fill
              priority
              sizes="(min-width: 1024px) 844px, 100vw"
            />
          </button>

          {thumbs.length > 0 && viewAllButton("itinerary-hero__view-all--main")}
        </div>

        {thumbs.length > 0 && (
          <div
            className="itinerary-hero__side"
            style={{ "--thumbs": thumbs.length } as CSSProperties}
          >
            {thumbs.map((image, i) => {
              const isLast = i === thumbs.length - 1;

              return (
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
                    <CmsImage
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 269px, 33vw"
                    />
                  </button>

                  {isLast && viewAllButton("itinerary-hero__view-all--thumb")}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Reveal>
  );
}
