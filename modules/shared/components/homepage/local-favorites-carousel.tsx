"use client";

import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaOptionsType } from "embla-carousel";
import Autoplay from "embla-carousel-autoplay";
import type { LocalFavoritePage } from "@/lib/api/homepage";
import { getDestinationHref } from "@/lib/utils";

function ArrowRight() {
  return (
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2 8h12M8.5 2.5 14 8l-5.5 5.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const OPTIONS: EmblaOptionsType = {
  loop: true,
  align: "start",
};

export function LocalFavoritesCarousel({
  items,
}: {
  items: LocalFavoritePage[];
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel(OPTIONS, [
    Autoplay({
      delay: 3500,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  ]);

  // The loop needs enough slides to fill wide screens
  const slides = items.length >= 8 ? items : [...items, ...items];

  return (
    <div className="favorites__viewport">
      <div ref={emblaRef} className="favorites__embla">
        <div className="favorites__track">
          {slides.map((item, i) => (
            <div key={`${item.id}-${i}`} className="favorites__slide">
              <div className="favorites__card">
                <Link href={getDestinationHref(item.title)} draggable={false}>
                  {item.featured_image && (
                    <Image
                      src={item.featured_image}
                      alt=""
                      fill
                      sizes="320px"
                      draggable={false}
                    />
                  )}
                  <div className="favorites__overlay" />
                  <div className="favorites__text">
                    {/* Title comes from WordPress with HTML entities (e.g. &#038;) */}
                    <h3 dangerouslySetInnerHTML={{ __html: item.title }} />
                    {item.subtitle && <p>{item.subtitle}</p>}
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => emblaApi?.scrollNext()}
        aria-label="Next places"
        className="favorites__next"
      >
        <ArrowRight />
      </button>
    </div>
  );
}
