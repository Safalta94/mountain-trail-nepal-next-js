"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { ItineraryFaq } from "@/lib/api/itinerary";

interface FaqSectionProps {
  data?: ItineraryFaq[];
}

export function FaqSection({ data }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  if (!data || !data.length) return null;

  return (
    <Reveal className="faq__section">
      <section id="faq" className="contents">
        <h2 className="overview__title">Frequently Asked Questions</h2>

        <ul className="faq__list">
          {data.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;

            return (
              <li key={faq.id} className="faq__item">
                <h3 className="faq__heading">
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="faq__trigger"
                  >
                    <span
                      className="faq__question"
                      dangerouslySetInnerHTML={{ __html: faq.title }}
                    />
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
                  className="faq__panel"
                  data-open={isOpen}
                >
                  <div className="faq__panel-inner">
                    <div
                      className="faq__answer"
                      dangerouslySetInnerHTML={{ __html: faq.content }}
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </Reveal>
  );
}
