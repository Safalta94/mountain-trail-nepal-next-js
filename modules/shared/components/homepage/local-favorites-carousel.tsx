"use client";

import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import type { LocalFavoritePage } from "@/lib/api/homepage";
import { getDestinationHref } from "@/lib/utils";
import { CmsImage } from "@/components/ui/cms-image";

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

export function LocalFavoritesCarousel({
  items,
}: {
  items: LocalFavoritePage[];
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, [
    Autoplay({
      delay: 3500,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  ]);

  const slides = items.length >= 8 ? items : [...items, ...items];

  return (
    <div className="favorites__viewport">
      <div ref={emblaRef} className="favorites__embla">
        <div className="favorites__track">
          {slides.map((item, i) => (
            <div key={`${item.id}-${i}`} className="favorites__slide">
              <div className="favorites__card">
                <Link href={getDestinationHref(item.title)} draggable={false}>
                  <CmsImage
                    src={item.featured_image}
                    alt=""
                    fill
                    sizes="320px"
                    draggable={false}
                  />
                  <div className="favorites__overlay" />
                  <div className="favorites__text">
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
