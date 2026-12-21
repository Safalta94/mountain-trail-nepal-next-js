"use client";

import { useId, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Section, SectionHeading } from "@/components/layouts/section";
import { GuideCard } from "@/components/Single-Service/guide-card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import type { AboutExperts } from "@/lib/api/about";
import { getLink } from "@/lib/utils";

interface AboutGuidesSectionProps {
  data?: AboutExperts;
}

export function AboutGuidesSection({ data }: AboutGuidesSectionProps) {
  const [emblaRef] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
  });
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  const team = data?.our_team || [];

  if (!data || !team.length) return null;

  return (
    <Section id="guides" className="service-guides__section">
      <div className="service-guides__head">
        <Reveal>
          <SectionHeading
            align="left"
            title={data.mini_title}
            description={data.short_content || undefined}
            className="mb-0 md:mb-0 max-md:mb-0!"
          />
        </Reveal>

        <Button
          href={getLink(data.click_link_1?.trim() ?? "", "/guides")}
          className="h-[47px] gap-2"
        >
          {data.button_text_1 || "View all Guides"}
        </Button>
      </div>

      <Reveal>
        <div className="service-guides__viewport" ref={emblaRef}>
          <div className="service-guides__track">
            {team.map((member, index) => {
              const isOpen = openIndex === index;

              return (
                <div key={member.id} className="service-guides__slide">
                  <GuideCard
                    guide={{
                      name: member.title,
                      role: member.designation || undefined,
                      // The bio is shown inside a <p>, so drop the CMS <p> tags
                      bio:
                        member.short_content.replace(/<\/?p>/g, "").trim() ||
                        undefined,
                      image: member.featured_image || undefined,
                    }}
                    overlayId={`${baseId}-bio-${index}`}
                    isOpen={isOpen}
                    onToggle={() => setOpenIndex(isOpen ? null : index)}
                    sizes="(min-width: 1024px) 437px, (min-width: 768px) 50vw, 100vw"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
