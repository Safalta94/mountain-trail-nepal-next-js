"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ServiceActivities } from "@/lib/api/service";

const FALLBACK_ACTIVITIES: ServiceActivities = {
  eyebrow: "",
  title: ["Activities that", "inspire mind, body & soul"],
  description:
    "Discover inspiring experiences through yoga, meditation, mindful movement, and spiritual practices that bring you closer to inner peace.",
  image: "/images/services/activities-yoga.jpg",
  image_alt: "Woman practicing yoga outdoors in a forest clearing",
  items: [
    {
      title: "Hatha Yoga",
      description:
        "Stretch out your surf-tired muscles with sunset yoga and start your mornings centered with guided meditation sessions.",
    },
    {
      title: "Guided Meditation",
      description: "Stretch out your surf-tired muscles with sunset yoga and start your mornings centered with guided meditation sessions.",
    },
    {
      title: "Pranayama & Breathing",
      description: "Stretch out your surf-tired muscles with sunset yoga and start your mornings centered with guided meditation sessions.",
    },
    {
      title: "Yoga Nidra",
      description: "Stretch out your surf-tired muscles with sunset yoga and start your mornings centered with guided meditation sessions.",
    },
    {
      title: "Sunrise & Sunset Meditation",
      description: "Stretch out your surf-tired muscles with sunset yoga and start your mornings centered with guided meditation sessions.",
    },
    {
      title: "Mantra Chanting",
      description: "Stretch out your surf-tired muscles with sunset yoga and start your mornings centered with guided meditation sessions.",
    },
  ],
};

interface ServiceActivitiesSectionProps {
  activities?: ServiceActivities;
  defaultOpen?: number | null;
}

export function ServiceActivitiesSection({
  activities = FALLBACK_ACTIVITIES,
  defaultOpen = 0,
}: ServiceActivitiesSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);
  const baseId = useId();

  if (activities.items.length === 0) return null;

  return (
    <section id="activities" className="service-activities__section">
        <div className="container-extra-small">
      <div className="service-activities__pattern">
        <Image
          src="/images/services/mandala.svg"
          alt="Decorative mandala pattern"
          aria-hidden="true"
          width={416}
          height={416}
        />
      </div>

      <div className="service-activities__inner">
        <Reveal>
          <SectionHeading
            eyebrow={activities.eyebrow || undefined}
            title={activities.title}
            description={activities.description || undefined}
            className="mb-6! md:mb-[52px]!"
          />
        </Reveal>

        <div className="service-activities__layout">
          <Reveal className="service-activities__image">
            <Image
              src={activities.image}
              alt={activities.image_alt}
              fill
              sizes="(min-width: 1024px) 437px, 100vw"
            />
          </Reveal>

          <Reveal delay={150} className="service-activities__list-wrap">
            <ul className="service-activities__list">
              {activities.items.map((item, index) => {
                const isOpen = openIndex === index;
                const panelId = `${baseId}-panel-${index}`;
                const buttonId = `${baseId}-button-${index}`;

                return (
                  <li
                    key={`${index}-${item.title}`}
                    className="service-activities__item"
                  >
                    <h3 className="service-activities__heading">
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="service-activities__trigger"
                      >
                        <span className="service-activities__title">
                          {item.title}
                        </span>
                        <span className="faq__chevron" data-open={isOpen}>
                          <Image
                            src="/images/itinerary/chevron.svg"
                            alt="Toggle answer"
                            aria-hidden="true"
                            width={9}
                            height={5}
                            className="faq__chevron-icon"
                          />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="service-activities__panel"
                      data-open={isOpen}
                    >
                      <div className="service-activities__panel-inner">
                        <p className="service-activities__description">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
      </div>
    </section>
  );
}