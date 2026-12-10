"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { Section } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ServiceGuides } from "@/lib/api/service";

const PLUS_ICON = "/images/services/plus.svg";

interface TeamGridSectionProps {
  team: ServiceGuides;
  id?: string;
}

export function TeamGridSection({ team, id = "team" }: TeamGridSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  if (team.items.length === 0) return null;

  return (
    <Section id={id} className="service-guides__section">
      <Reveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.items.map((member, index) => {
            const isOpen = openIndex === index;
            const overlayId = `${baseId}-bio-${index}`;

            return (
              <article
                key={`${index}-${member.name}`}
                className="service-guides__card"
              >
                <Image
                  src={member.image}
                  alt={`Portrait of ${member.name}`}
                  fill
                  sizes="(min-width: 1024px) 437px, (min-width: 640px) 50vw, 100vw"
                  className="service-guides__photo"
                />

                <div
                  id={overlayId}
                  className="service-guides__overlay"
                  data-open={isOpen}
                  aria-hidden={!isOpen}
                >
                  <div className="service-guides__bio">
                    <h3>{member.name}</h3>
                    <p>{member.bio}</p>
                  </div>
                </div>

                <span className="service-guides__glass service-guides__name">
                  {member.name}
                </span>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={overlayId}
                  aria-label={
                    isOpen
                      ? `Close bio of ${member.name}`
                      : `Read bio of ${member.name}`
                  }
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="service-guides__glass service-guides__toggle"
                >
                  {isOpen ? (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1.5 1.5L12.5 12.5M12.5 1.5L1.5 12.5"
                        stroke="#fff"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  ) : (
                    <Image
                      src={PLUS_ICON}
                      alt="Plus icon"
                      aria-hidden="true"
                      width={14}
                      height={14}
                    />
                  )}
                </button>

                <span className="service-guides__glass service-guides__role">
                  {member.role}
                </span>
              </article>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}