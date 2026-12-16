"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { ItineraryDetail } from "@/lib/api/itinerary";
import{ Fancybox } from "@/components/ui/fancybox";

const FALLBACK_DETAIL: ItineraryDetail = {
  title: "Detail Itinerary",
  days: [
    {
      day: "Day 01",
      title: "Arrival in Ghandruk",
      description:
        "Start your retreat journey with a picturesque drive to Ghandruk through lush hills, terraced farms, and mountain villages. After reaching the destination, check in at the place where you are staying and get settled down there. Practice some yoga, followed by breathing or singing bowl meditation. In the evening, spend time walking around the village in the calm environment of the mountains before heading for dinner and sleep.",
      meals: "All Meals (B, L, D)",
      accommodation: "Tents & Homestay",
    },
    {
      day: "Day 02",
      title: "A Full Day of Yoga, Meditation, and Cultural Exploration in",
      description:
        "Begin the day with sunrise yoga and pranayama, followed by a guided cultural walk through the village.",
      meals: "All Meals (B, L, D)",
      accommodation: "Gurung Homestay",
    },
  ],
};

const MAP_IMAGE = {
  src: "/images/itinerary/map.jpg",
  alt: "Illustrated route map of the 4-Day Authentic Nepal Wellness & Nature Experience, from Kathmandu through Gola Bhanjyang, Gandaki River and Jyamrung Danda",
  width: 750,
  height: 537,
};

interface DetailItinerarySectionProps {
  detail?: ItineraryDetail;
}

export function DetailItinerarySection({
  detail = FALLBACK_DETAIL,
}: DetailItinerarySectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="detail-itinerary" className="itinerary-detail__section">
      <Reveal className="itinerary-detail__block">
        <h2 className="overview__title">{detail.title}</h2>

        <div className="itinerary-detail__list">
          {detail.days.map((item, index) => {
            const isOpen = openIndex === index;
            const triggerId = `itinerary-day-trigger-${index}`;
            const panelId = `itinerary-day-panel-${index}`;

            return (
              <div
                key={item.day}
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
                <span className="itinerary-detail__heading"
                    style={{ display: "flex", alignItems: "flex-start", gap: "6px" }}
                  >
                    <strong style={{ flexShrink: 0, whiteSpace: "nowrap" }}>{item.day}:</strong>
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
                      <p className="itinerary-detail__description">
                        {item.description}
                      </p>

                      <hr className="itinerary-detail__divider" />

                      <div className="itinerary-detail__meta">
                        <div className="itinerary-detail__meta-item">
                          <span className="itinerary-detail__meta-icon">
                            <Image
                              src="/images/trip-facts/meals.svg"
                              alt="Meals icon"
                              aria-hidden="true"
                              width={21}
                              height={21}
                            />
                          </span>
                          <div className="itinerary-detail__meta-text">
                            <span className="itinerary-detail__meta-label">
                              Meals
                            </span>
                            <span className="itinerary-detail__meta-value">
                              {item.meals}
                            </span>
                          </div>
                        </div>

                        <div className="itinerary-detail__meta-item">
                          <span className="itinerary-detail__meta-icon">
                            <Image
                              src="/images/trip-facts/accommodations.svg"
                              alt="Accommodations icon"
                              aria-hidden="true"
                              width={21}
                              height={21}
                            />
                          </span>
                          <div className="itinerary-detail__meta-text">
                            <span className="itinerary-detail__meta-label">
                              Accommodations
                            </span>
                            <span className="itinerary-detail__meta-value">
                              {item.accommodation}
                            </span>
                          </div>
                        </div>
                      </div>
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
          <Fancybox className="itinerary-detail__map-frame">
            <a
              href={MAP_IMAGE.src}
              data-fancybox="itinerary-map"
              data-caption={MAP_IMAGE.alt}
              aria-label="View route map full screen"
              className="block cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#02458B]"
            >
              <Image
                src={MAP_IMAGE.src}
                alt={MAP_IMAGE.alt}
                width={MAP_IMAGE.width}
                height={MAP_IMAGE.height}
                sizes="(min-width: 1024px) 750px, 100vw"
                className="itinerary-detail__map-image"
              />
            </a>
          </Fancybox>
        </Reveal>
    </section>
  );
}