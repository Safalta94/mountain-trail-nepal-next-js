"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ServiceActivities } from "@/lib/api/service";
import { decodeHtml } from "@/lib/utils";

interface ServiceActivitiesSectionProps {
  data?: ServiceActivities | false | null;
}

export function ServiceActivitiesSection({
  data,
}: ServiceActivitiesSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [imageIndex, setImageIndex] = useState(0);
  const baseId = useId();

  const items = (data && data.items) || [];

  if (!data || !items.length) return null;

  const activeItem = items[imageIndex] ?? items[0];
  const activeImage = activeItem.image;

  const handleToggle = (index: number) => {
    const isOpen = openIndex === index;
    setOpenIndex(isOpen ? null : index);
    if (!isOpen) setImageIndex(index);
  };

  return (
    <section id="activities" className="service-activities__section">
      <div className="container-extra-small">
        {/* Static Version: decoration, not in the API */}
        <div className="service-activities__pattern">
          <Image
            src="/images/services/mandala.svg"
            alt=""
            aria-hidden="true"
            width={416}
            height={416}
          />
        </div>

        <div className="service-activities__inner">
          <Reveal>
            <SectionHeading
              title={data.main_title}
              description={data.short_content || undefined}
              className="mb-6! md:mb-[52px]!"
            />
          </Reveal>

          <div className="service-activities__layout">
            {activeImage && (
              <Reveal className="service-activities__image">
                <Image
                  src={activeImage}
                  alt={decodeHtml(activeItem.title)}
                  fill
                  sizes="(min-width: 1024px) 437px, 100vw"
                />
              </Reveal>
            )}

            <Reveal delay={150} className="service-activities__list-wrap">
              <ul className="service-activities__list">
                {items.map((item, index) => {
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
                          onClick={() => handleToggle(index)}
                          className="service-activities__trigger"
                        >
                          <span
                            className="service-activities__title"
                            dangerouslySetInnerHTML={{ __html: item.title }}
                          />
                          <span className="faq__chevron" data-open={isOpen}>
                            <Image
                              src="/images/itinerary/chevron.svg"
                              alt=""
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
                          <p
                            className="service-activities__description"
                            dangerouslySetInnerHTML={{ __html: item.short_content }}
                          />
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
