"use client";

import { useState } from "react";
import Image from "next/image";
import type { FaqItem } from "@/lib/api/faq";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faq__list faq-page__list">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const triggerId = `faq-trigger-${index}`;
        const panelId = `faq-panel-${index}`;

        return (
          <div key={index} className="faq__item">
            <h2 className="faq__heading">
              <button
                type="button"
                id={triggerId}
                className="faq__trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span
                  className="faq__question"
                  dangerouslySetInnerHTML={{ __html: item.question }}
                />
                <span className="faq__chevron" data-open={isOpen}>
                  <Image
                    src="/images/itinerary/chevron.svg"
                    alt=""
                    width={9}
                    height={5}
                    className="faq__chevron-icon"
                  />
                </span>
              </button>
            </h2>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className="faq__panel"
              data-open={isOpen}
              inert={!isOpen}
            >
              <div className="faq__panel-inner">
                <div
                  className="faq__answer"
                  dangerouslySetInnerHTML={{ __html: item.answer }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}