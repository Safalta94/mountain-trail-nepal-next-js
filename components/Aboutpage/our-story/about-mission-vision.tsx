"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { AboutMissionVision } from "@/lib/api/about";

const FALLBACK_MISSION_VISION: AboutMissionVision = {
  items: [
    {
      eyebrow: "Our mission",
      statement:
        "To create meaningful travel experiences that connect people with nature, culture, and wellbeing while encouraging responsible exploration.",
      description:
        "We pledge uncompromising protection of the Himalayan ecosystem and total fairness toward the Sherpa, Tamang, and Gurung communities who guide our paths.",
      icon: "/images/about/mission.svg",
    },
    {
      eyebrow: "Our vision",
      statement:
        "To inspire a more mindful way of travelling, where every journey brings people closer to themselves, nature, and the world around them.",
      description:
        "We aspire to establish the international benchmark for quiet, regenerative alpine tourism—proving that slow, intentional travel builds both stronger humans and more resilient mountain villages.",
      icon: "/images/about/vision.svg",
    },
  ],
};

interface AboutMissionVisionSectionProps {
  missionVision?: AboutMissionVision;
}

export function AboutMissionVisionSection({
  missionVision = FALLBACK_MISSION_VISION,
}: AboutMissionVisionSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="about-mission-vision" className="about-mv__section">
      <div className="container">
        <div className="about-mv__grid">
          {missionVision.items.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <Reveal
                key={item.eyebrow}
                className="h-full"
                delay={index * 150}
              >
                <div
                  tabIndex={0}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  className={`about-mv__card ${
                    isActive ? "about-mv__card--active" : ""
                  }`}
                >
                  <Image
                    src={item.icon}
                    alt={`${item.eyebrow} icon`}
                    aria-hidden="true"
                    width={57}
                    height={51}
                    className="about-mv__icon"
                  />

                  <div className="about-mv__body">
                    <div className="about-mv__heading">
                      <h2 className="about-eyebrow">{item.eyebrow}</h2>
                      <p className="about-mv__statement">{item.statement}</p>
                    </div>
                    <p className="about-mv__description">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}