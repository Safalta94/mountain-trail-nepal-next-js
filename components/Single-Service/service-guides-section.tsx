"use client";

import { useCallback, useEffect, useId, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import { GuideCard } from "./guide-card";
import type { ServiceGuides } from "@/lib/api/service";

const ARROW_ICON = "/images/services/arrow.svg";

interface ServiceGuidesSectionProps {
  data?: ServiceGuides;
}

export function ServiceGuidesSection({ data }: ServiceGuidesSectionProps) {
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
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const items = data?.items || [];

  if (!data || !items.length) return null;

  return (
    <Section id="guides" className="service-guides__section">
      <div className="service-guides__head">
        <Reveal>
          <SectionHeading
            align="left"
            title={data.title}
            description={data.description || undefined}
            className="mb-0 md:mb-0 max-md:mb-0!"
          />
        </Reveal>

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
                alt=""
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
                alt=""
                aria-hidden="true"
                width={16}
                height={16}
              />
            </button>
        </div>
      </div>

      <Reveal>
        <div className="service-guides__viewport" ref={emblaRef}>
          <div className="service-guides__track">
            {items.map((guide, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={`${index}-${guide.name}`}
                  className="service-guides__slide"
                >
                  <GuideCard
                    guide={guide}
                    overlayId={`${baseId}-bio-${index}`}
                    isOpen={isOpen}
                    onToggle={() => setOpenIndex(isOpen ? null : index)}
                    sizes="(min-width: 1024px) 437px, (min-width: 768px) 50vw, 100vw"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
