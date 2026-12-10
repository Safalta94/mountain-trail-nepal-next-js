"use client";

import { useCallback, useEffect, useId, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import type { ServiceGuides } from "@/lib/api/service";

const ARROW_ICON = "/images/services/arrow.svg";
const PLUS_ICON = "/images/services/plus.svg";

const FALLBACK_BIO =
  "Raised in the Annapurna shadows, Pasang studied at the classic ashrams of Rishikesh and Haridwar before returning to his ancestral valleys. He specializes in acoustic chakra resonance and adaptive yoga for trekkers.";

const FALLBACK_GUIDES: ServiceGuides = {
  title: "Meet Your Yoga Experts",
  description:
    "Learn from experienced yoga instructors who guide you through mindful practices, meditation, and a more balanced way of living.",
  items: [
    {
      name: "Acharya Pasang Gurung",
      role: "Lead Yogacharya",
      bio: FALLBACK_BIO,
      image: "/images/services/guide-1.jpg",
    },
    {
      name: "Acharya Pasang Gurung",
      role: "Lead Yogacharya",
      bio: FALLBACK_BIO,
      image: "/images/services/guide-1.jpg",
    },
    {
      name: "Acharya Pasang Gurung",
      role: "Lead Yogacharya",
      bio: FALLBACK_BIO,
      image: "/images/services/guide-2.jpg",
    },
  ],
};

interface ServiceGuidesSectionProps {
  guides?: ServiceGuides;
  cta?: { label: string; href: string };
  className?: string;
}


export function ServiceGuidesSection({
  guides = FALLBACK_GUIDES,
  cta,
  className,
}: ServiceGuidesSectionProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
  });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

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

  if (guides.items.length === 0) return null;

  return (
    <Section
      id="guides"
      className={["service-guides__section", className]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="service-guides__head">
        <Reveal>
          <SectionHeading
            align="left"
            title={guides.title}
            description={guides.description || undefined}
            className="mb-10 md:mb-20 max-md:mb-20!"
          />
        </Reveal>

        {cta ? (
          <Reveal delay={150}>
            <Button href={cta.href}>{cta.label}</Button>
          </Reveal>
        ) : (
          <div className="service-guides__nav">
            <button
              type="button"
              aria-label="Previous guide"
              className="service-guides__arrow service-guides__arrow--prev"
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canPrev}
            >
              <Image
                src={ARROW_ICON}
                alt="Arrow Icon"
                aria-hidden="true"
                width={16}
                height={16}
              />
            </button>
            <button
              type="button"
              aria-label="Next guide"
              className="service-guides__arrow service-guides__arrow--next"
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canNext}
            >
              <Image
                src={ARROW_ICON}
                alt="Arrow Icon"
                aria-hidden="true"
                width={16}
                height={16}
              />
            </button>
          </div>
        )}
      </div>

      <Reveal>
        <div className="service-guides__viewport" ref={emblaRef}>
          <div className="service-guides__track">
            {guides.items.map((guide, index) => {
              const isOpen = openIndex === index;
              const overlayId = `${baseId}-bio-${index}`;

              return (
                <div
                  key={`${index}-${guide.name}`}
                  className="service-guides__slide"
                >
                  <article className="service-guides__card">
                    <Image
                      src={guide.image}
                      alt={`Portrait of ${guide.name}`}
                      fill
                      sizes="(min-width: 1024px) 437px, (min-width: 768px) 50vw, 100vw"
                      className="service-guides__photo"
                    />

                    <div
                      id={overlayId}
                      className="service-guides__overlay"
                      data-open={isOpen}
                      aria-hidden={!isOpen}
                    >
                      <div className="service-guides__bio">
                        <h3>{guide.name}</h3>
                        <p>{guide.bio}</p>
                      </div>
                    </div>

                    <span className="service-guides__glass service-guides__name">
                      {guide.name}
                    </span>

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={overlayId}
                      aria-label={
                        isOpen
                          ? `Close bio of ${guide.name}`
                          : `Read bio of ${guide.name}`
                      }
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="service-guides__glass service-guides__toggle"
                    >
                      {isOpen ? (
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M1.5 1.5L12.5 12.5M12.5 1.5L1.5 12.5"
                            stroke="#fff"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      ) : (
                        <Image
                          src={PLUS_ICON}
                          alt="Plus Icon"
                          aria-hidden="true"
                          width={14}
                          height={14}
                        />
                      )}
                    </button>

                    <span className="service-guides__glass service-guides__role">
                      {guide.role}
                    </span>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}