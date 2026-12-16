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
import type { HomepageWhyTravel } from "@/lib/api/homepage";

const FALLBACK_WHY_TRAVEL: HomepageWhyTravel = {
  eyebrow: "Why travel with us",
  title: ["Meaningful experiences,", "guided by local knowledge"],
  description:
    "We believe the best journeys go beyond beautiful destinations. They connect you with nature, local communities, and experiences that stay with you.",
  items: [
    {
      title: "Local Expertise",
      description:
        "Explore Nepal with knowledgeable local guides who understand the trails and culture.",
      icon: "/images/why/local-expertise.svg",
    },
    {
      title: "Personalized Journeys",
      description:
        "Find experiences that match your interests, schedule, and travel style.",
      icon: "/images/why/personalized-journeys.svg",
    },
    {
      title: "Nature & Wellness",
      description:
        "Enjoy meaningful experiences that bring you closer to nature and wellbeing.",
      icon: "/images/why/nature-wellness.svg",
    },
    {
      title: "Authentic Connections",
      description:
        "Connect with local communities and discover Nepal beyond popular destinations.",
      icon: "/images/why/authentic-connections.svg",
    },
    {
      title: "Thoughtful Support",
      description:
        "Get guidance and assistance throughout your trip planning and experience.",
      icon: "/images/why/thoughtful-support.svg",
    },
    {
      title: "Flexible Experiences",
      description:
        "Choose from different experiences and customize your journey where available.",
      icon: "/images/why/flexible-experiences.svg",
    },
  ],
  cta: { label: "Discover Our Story", href: "/about-us/our-story" },
};

// Same behaviour as the Local Favorites carousel; turned off from lg up (grid).
const CAROUSEL_OPTIONS: EmblaOptionsType = {
  loop: true,
  align: "start",
  breakpoints: {
    "(min-width: 1024px)": { active: false },
  },
};

interface WhyTravelSectionProps {
  whyTravel?: HomepageWhyTravel;
}

export function WhyTravelSection({
  whyTravel = FALLBACK_WHY_TRAVEL,
}: WhyTravelSectionProps) {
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

  return (
    <section id="why-travel" className="why-travel__section">
      <div className="container-small">
        <div className="why-travel__inner">
          <Reveal>
            <SectionHeading
              eyebrow={whyTravel.eyebrow}
              title={whyTravel.title}
              description={whyTravel.description}
            />
          </Reveal>

          <div ref={emblaRef} className="why-travel__viewport">
            <div className="why-travel__grid grid-centered-3-sm">
            {whyTravel.items.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <div key={item.title} className="why-travel__slide">
                <Reveal
                  className="h-full"
                  delay={(index % 3) * 150}
                >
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
                      <Image src={item.icon} alt={item.title} width={24} height={24} />
                    </div>

                    <div className="why-travel__text">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </Reveal>
                </div>
              );
            })}
            </div>
          </div>

          <Reveal>
            <Button href={whyTravel.cta.href} variant="primary">
              {whyTravel.cta.label}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}