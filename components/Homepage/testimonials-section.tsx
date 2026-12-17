"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { HomepageTestimonials, Testimonial } from "@/lib/api/homepage";

const STAR_ICON = "/images/star.svg";
const QUOTE_ICON = "/images/quote.svg";

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={direction === "left" ? "rotate-180" : undefined}
    >
      <path
        d="M1.5 8h13M9 2.5 14.5 8 9 13.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;

  return (
    <div
      className="testimonials__stars"
      role="img"
      aria-label={`Rated ${rating} out of 5`}
    >
      {Array.from({ length: full }).map((_, i) => (
        <Image key={i} src={STAR_ICON} alt="Star" width={17} height={17} />
      ))}
      {hasHalf && (
        <div className="testimonials__star-half">
          <Image src={STAR_ICON} alt="Empty star" width={17} height={17} />
          <Image src={STAR_ICON} alt="Half star" width={17} height={17} />
        </div>
      )}
    </div>
  );
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <article className="testimonials__card">
      <div className="testimonials__content">
        <div className="testimonials__top">
          <Stars rating={item.review_star} />
          <div className="testimonials__quote-icon">
            <Image
              src={QUOTE_ICON}
              alt="Opening quotation mark"
              width={15}
              height={25}
            />
            <Image
              src={QUOTE_ICON}
              alt="Opening quotation mark"
              width={15}
              height={25}
            />
          </div>
        </div>
        {/* Content comes from WordPress as HTML, already in quote marks */}
        <div
          className="testimonials__quote"
          dangerouslySetInnerHTML={{ __html: item.content }}
        />
      </div>

      <div className="testimonials__divider" aria-hidden="true" />

      <div className="testimonials__author">
        <div className="testimonials__avatar">
          {item.featured_image && (
            <Image
              src={item.featured_image}
              alt={`Portrait of ${item.title}`}
              fill
              sizes="44px"
            />
          )}
        </div>
        <div className="testimonials__author-text">
          <p>{item.title}</p>
          <p>{item.address}</p>
        </div>
      </div>
    </article>
  );
}

interface TestimonialsSectionProps {
  data?: HomepageTestimonials;
  className?: string;
  /** "carousel" = heading + slider (default). "grid" = no heading, all cards in a 3-column grid. */
  variant?: "carousel" | "grid";
}

export function TestimonialsSection({
  data,
  className,
  variant = "carousel",
}: TestimonialsSectionProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
  });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const onSelect = useCallback((api: NonNullable<typeof emblaApi>) => {
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const items = data?.testimonials || [];

  if (!data || !items.length) return null;

  if (variant === "grid") {
    return (
      <Section id="testimonials" className={className}>
        <Reveal>
          <div className="grid grid-cols-1 gap-6 grid-centered-3">
            {items.map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
          </div>
        </Reveal>
      </Section>
    );
  }

  return (
    <Section id="testimonials" className={className}>
      <Reveal>
        <SectionHeading
          eyebrow={data.mini_title}
          title={data.main_title}
          description={data.short_content}
        />
      </Reveal>

      <Reveal>
        <div className="testimonials__viewport" ref={emblaRef}>
          <div className="testimonials__track">
            {items.map((item) => (
              <div key={item.id} className="testimonials__slide">
                <TestimonialCard item={item} />
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="testimonials__nav">
        <button
          type="button"
          aria-label="Previous testimonial"
          className="testimonials__btn"
          onClick={() => emblaApi?.scrollPrev()}
          disabled={!canPrev}
        >
          <ArrowIcon direction="left" />
        </button>
        <button
          type="button"
          aria-label="Next testimonial"
          className="testimonials__btn"
          onClick={() => emblaApi?.scrollNext()}
          disabled={!canNext}
        >
          <ArrowIcon direction="right" />
        </button>
      </div>
    </Section>
  );
}
