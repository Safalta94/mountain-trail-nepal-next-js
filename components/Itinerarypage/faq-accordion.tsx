"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import type { FaqItem  } from "@/lib/api/faq";

const FALLBACK_FAQS: FaqItem [] = [
  {
    question: "What wildlife can I see during a Chitwan safari?",
    answer:
      "During safari in Chitwan, you may encounter one-horned rhinoceros, spotted deer, wild boars, monkeys, and a variety of bird species. Chitwan National Park is also home to Bengal tigers, leopards, sloth bears, and other elusive animals. Wildlife sightings are never guaranteed, as animals move freely through their natural habitats.",
  },
  {       
    question: "Can beginners participate in the Chitwan jungle walk and jeep safari?",
    answer: "During safari in Chitwan, you may encounter one-horned rhinoceros, spotted deer, wild boars, monkeys, and a variety of bird species. Chitwan National Park is also home to Bengal tigers, leopards, sloth bears, and other elusive animals. Wildlife sightings are never guaranteed, as animals move freely through their natural habitats.",
  },
  {
    question: "Is Chitwan suitable for birdwatching and nature photography?",
    answer: "During safari in Chitwan, you may encounter one-horned rhinoceros, spotted deer, wild boars, monkeys, and a variety of bird species. Chitwan National Park is also home to Bengal tigers, leopards, sloth bears, and other elusive animals. Wildlife sightings are never guaranteed, as animals move freely through their natural habitats.",
  },
  {
    question: "Is a jungle walk safe for visitors?",
    answer: "During safari in Chitwan, you may encounter one-horned rhinoceros, spotted deer, wild boars, monkeys, and a variety of bird species. Chitwan National Park is also home to Bengal tigers, leopards, sloth bears, and other elusive animals. Wildlife sightings are never guaranteed, as animals move freely through their natural habitats.",
  },
];

interface FaqSectionProps {
  faqs?: FaqItem [];
  title?: string;
  defaultOpen?: number | null;
}

export function FaqSection({
  faqs = FALLBACK_FAQS,
  title = "Frequently Asked Questions",
  defaultOpen = 0,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);
  const baseId = useId();

  if (faqs.length === 0) return null;

  return (
    <Reveal className="faq__section">
      <section id="faq" className="contents">
        <h2 className="overview__title">{title}</h2>

        <ul className="faq__list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;

            return (
              <li key={`${index}-${faq.question}`} className="faq__item">
                <h3 className="faq__heading">
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="faq__trigger"
                  >
                    <span className="faq__question">{faq.question}</span>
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
                    <p className="faq__answer">{faq.answer}</p>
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