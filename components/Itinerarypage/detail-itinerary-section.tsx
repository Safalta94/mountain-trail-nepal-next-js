"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { Fancybox } from "@/components/ui/fancybox";
import type { ItineraryDays } from "@/lib/api/itinerary";
import { CmsImage } from "@/components/ui/cms-image";

interface DetailItinerarySectionProps {
  data?: ItineraryDays;
}

export function DetailItinerarySection({ data }: DetailItinerarySectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const items = data?.details || [];

  if (!data || !items.length) return null;

  return (
    <section id="detail-itinerary" className="itinerary-detail__section">
      <Reveal className="itinerary-detail__block">
        <h2 className="overview__title">Detail Itinerary</h2>

        <div className="itinerary-detail__list">
          {items.map((item, index) => {
            // Day hikes use a time ("06:30") instead of a day number ("01")
            const day = /^\d+$/.test(item.day) ? `Day ${item.day}` : item.day;
            const meta = [
              { label: "Meals", icon: "meals", value: item.meals },
              { label: "Accommodations", icon: "accommodations", value: item.accommodations },
            ].filter(({ value }) => value);
            const isOpen = openIndex === index;
            const triggerId = `itinerary-day-trigger-${index}`;
            const panelId = `itinerary-day-panel-${index}`;

            return (
              <div
                key={`${index}-${item.day}`}
                className="itinerary-detail__item"
                data-open={isOpen}
              >
                <button
                  type="button"
                  id={triggerId}
                  className="itinerary-detail__trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span
                    className="itinerary-detail__heading"
                    style={{ display: "flex", alignItems: "flex-start", gap: "6px" }}
                  >
                    <strong style={{ flexShrink: 0, whiteSpace: "nowrap" }}>
                      {day}:
                    </strong>
                    <span style={{ minWidth: 0 }}>{item.title}</span>
                  </span>
                  <span className="itinerary-detail__chevron">
                    <Image
                      src="/images/itinerary/chevron.svg"
                      alt="Toggle day details"
                      aria-hidden="true"
                      width={9}
                      height={5}
                      className="itinerary-detail__chevron-icon"
                    />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="itinerary-detail__panel"
                  inert={!isOpen}
                >
                  <div className="itinerary-detail__panel-inner">
                    <div className="itinerary-detail__content">
                      <div
                        className="itinerary-detail__description"
                        dangerouslySetInnerHTML={{ __html: item.short_content }}
                      />

                      {meta.length > 0 && (
                        <>
                          <hr className="itinerary-detail__divider" />

                          <div className="itinerary-detail__meta">
                            {meta.map(({ label, icon, value }) => (
                              <div key={label} className="itinerary-detail__meta-item">
                                <span className="itinerary-detail__meta-icon">
                                  <Image
                                    src={`/images/trip-facts/${icon}.svg`}
                                    alt={`${label} icon`}
                                    aria-hidden="true"
                                    width={21}
                                    height={21}
                                  />
                                </span>
                                <div className="itinerary-detail__meta-text">
                                  <span className="itinerary-detail__meta-label">
                                    {label}
                                  </span>
                                  <span className="itinerary-detail__meta-value">
                                    {value}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>

      <Reveal className="itinerary-detail__map">
        <h2 className="overview__title">Map</h2>
        {data.map_image ? (
          <Fancybox className="itinerary-detail__map-frame">
            <a
              href={data.map_image}
              data-fancybox="itinerary-map"
              data-caption="Route map"
              aria-label="View route map full screen"
              className="block cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#02458B]"
            >
              <Image
                src={data.map_image}
                alt="Route map"
                width={750}
                height={537}
                sizes="(min-width: 1024px) 750px, 100vw"
                className="itinerary-detail__map-image"
              />
            </a>
          </Fancybox>
        ) : (
          <CmsImage
            src={data.map_image}
            alt=""
            width={750}
            height={537}
            className="itinerary-detail__map-image"
          />
        )}
      </Reveal>
    </section>
  );
}
