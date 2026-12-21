"use client";

import { useId, useState } from "react";
import { Section } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { TeamMember } from "@/lib/api/meet-our-team";
import { TeamCard } from "./team-card";

interface TeamSectionProps {
  members?: TeamMember[];
}

export function TeamSection({ members = [] }: TeamSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  if (members.length === 0) return null;

  return (
    <Section id="team" className="service-guides__section">
      <Reveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member, index) => {
            const isOpen = openIndex === index;

            return (
              <TeamCard
                key={member.id}
                member={member}
                bioId={`${baseId}-bio-${index}`}
                isOpen={isOpen}
                onToggle={() => setOpenIndex(isOpen ? null : index)}
              />
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}
