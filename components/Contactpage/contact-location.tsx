import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ContactLocation } from "@/lib/api/contact";
import { stripParagraphs } from "@/lib/utils";

interface ContactLocationSectionProps {
  data?: ContactLocation;
}

export function ContactLocationSection({ data }: ContactLocationSectionProps) {
  const src = data?.map.match(/src="([^"]+)"/)?.[1];

  if (!data || !src) return null;

  return (
    <Section id="location" className="location__section">
      <div className="location__inner">
        <Reveal>
          <SectionHeading
            as="h2"
            align="left"
            eyebrow="Our Location"
            title={data.location_title || "Find us in Nepal"}
            description={
              stripParagraphs(data.short_content) ||
              "Visit our location or get in touch with our team to start planning your next experience."
            }
            className="mb-8 md:mb-[52px]"
          />
        </Reveal>

        <Reveal delay={150} className="location__map">
          <div className="location__map-frame">
            <iframe
              src={src}
              title="Map showing our office location"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
