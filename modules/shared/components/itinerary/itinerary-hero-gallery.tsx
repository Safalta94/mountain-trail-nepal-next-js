"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import type { ItineraryHero } from "@/lib/api/itinerary";

interface ItineraryHeroGalleryProps {
  images: ItineraryHero["images"];
}

export function ItineraryHeroGallery({ images }: ItineraryHeroGalleryProps) {
  const [active, setActive] = useState(0);

  return (
    <div
      className="itinerary-hero__gallery"
      data-count={images.length}
      data-active={active}
    >
      {images.map((image, i) => (
        <Reveal
          key={image.src}
          className="itinerary-hero__image"
          delay={i * 150}
        >
          <button
            type="button"
            className="itinerary-hero__image-btn"
            onClick={() => setActive(i)}
            aria-pressed={active === i}
            aria-label={`Show larger: ${image.alt}`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 621px, (min-width: 640px) 50vw, 100vw"
            />
          </button>
        </Reveal>
      ))}
    </div>
  );
}