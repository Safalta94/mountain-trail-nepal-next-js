"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaOptionsType } from "embla-carousel";
import Autoplay from "embla-carousel-autoplay";
import { SectionHeading } from "@/components/layouts/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { LeafBloom } from "@/components/ui/lotus-bloom";
import { getLink } from "@/lib/utils";
import type { HomepageWhyTravel } from "@/lib/api/homepage";

// Same behaviour as the Local Favorites carousel; turned off from lg up (grid).
const CAROUSEL_OPTIONS: EmblaOptionsType = {
  loop: true,
  align: "start",
  breakpoints: {
    "(min-width: 1024px)": { active: false },
  },
};

interface WhyTravelSectionProps {
  data?: HomepageWhyTravel;
}

export function WhyTravelSection({ data }: WhyTravelSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [bloomKeys, setBloomKeys] = useState<Record<number, number>>({});

  const activate = useCallback((index: number) => {
    setActiveIndex(index);
    setBloomKeys((prev) => ({ ...prev, [index]: (prev[index] ?? 0) + 1 }));
  }, []);

  const [emblaRef, emblaApi] = useEmblaCarousel(CAROUSEL_OPTIONS, [
    Autoplay({
      delay: 3500,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  ]);

  // No hover on touch screens: highlight the card the slider lands on.
  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => activate(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, activate]);

  const items = data?.details || [];

  if (!data || !items.length) return null;

  return (
    <section id="why-travel" className="why-travel__section">
      <div className="container-small">
        <div className="why-travel__inner">
          <Reveal>
            <SectionHeading
              eyebrow={data.mini_title}
              title={data.main_title}
              description={data.short_content}
            />
          </Reveal>

          <div ref={emblaRef} className="why-travel__viewport">
            <div className="why-travel__grid">
              {items.map((item, index) => {
                const isActive = index === activeIndex;

                return (
                  <div key={item.wcd_title} className="why-travel__slide">
                    <Reveal className="h-full" delay={(index % 3) * 150}>
                      <div
                        tabIndex={0}
                        onMouseEnter={() => activate(index)}
                        onFocus={() => activate(index)}
                        className={`why-travel__card ${
                          isActive ? "why-travel__card--active" : ""
                        }`}
                      >
                        <div className="why-travel__leaf" aria-hidden="true">
                          <LeafBloom
                            key={bloomKeys[index] ?? 0}
                            play={bloomKeys[index] !== undefined}
                            className="why-travel__leaf-svg"
                          />
                        </div>

                        <div className="why-travel__icon">
                          {item.wcd_image_icon && (
                            <Image
                              src={item.wcd_image_icon}
                              alt=""
                              width={24}
                              height={24}
                            />
                          )}
                        </div>

                        <div className="why-travel__text">
                          <h3
                            dangerouslySetInnerHTML={{ __html: item.wcd_title }}
                          />
                          <p
                            dangerouslySetInnerHTML={{
                              __html: item.wcd_short_content,
                            }}
                          />
                        </div>
                      </div>
                    </Reveal>
                  </div>
                );
              })}
            </div>
          </div>

          {data.button_text_1 && (
            <Reveal>
              <Button href={getLink(data.click_link_1, "/about-us/our-story")}>
                <span dangerouslySetInnerHTML={{ __html: data.button_text_1 }} />
              </Button>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
