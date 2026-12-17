"use client";

import { useId, useState } from "react";
import { Section } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import { GuideCard } from "./guide-card";
import type { ServiceGuides } from "@/lib/api/service";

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

            return (
              <GuideCard
                key={`${index}-${member.name}`}
                guide={member}
                overlayId={`${baseId}-bio-${index}`}
                isOpen={isOpen}
                onToggle={() => setOpenIndex(isOpen ? null : index)}
                sizes="(min-width: 1024px) 437px, (min-width: 640px) 50vw, 100vw"
              />
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}
