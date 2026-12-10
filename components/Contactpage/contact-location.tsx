import Image from "next/image";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ContactMap } from "@/lib/api/contact";

const FALLBACK_MAP: ContactMap = {
  eyebrow: "Our Location",
  title: "Find us in Nepal",
  description:
    "Visit our location or get in touch with our team to start planning your next experience.",
  embed_url: "https://www.google.com/maps?q=Buddhanagar,+Kathmandu&output=embed",
  map_title: "Map showing our office location in Buddhanagar, Kathmandu",
};

interface ContactLocationSectionProps {
  map?: ContactMap;
}

export function ContactLocationSection({
  map = FALLBACK_MAP,
}: ContactLocationSectionProps) {
  return (
    <Section id="location" className="location__section">
      <div className="location__pattern location__pattern--dots">
        <Image
          src="/images/contact/location-dots.svg"
          alt="location-dots"
          aria-hidden="true"
          width={433}
          height={433}
        />
      </div>
      <div className="location__pattern location__pattern--pin">
        <Image
          src="/images/contact/location-pin.svg"
          alt="location-pin"
          aria-hidden="true"
          width={568}
          height={565}
        />
      </div>

      <div className="location__inner">
        <Reveal>
          <SectionHeading
            as="h2"
            align="left"
            eyebrow={map.eyebrow}
            title={map.title}
            description={map.description}
            className="mb-8 md:mb-[52px]"
          />
        </Reveal>

        <Reveal delay={150} className="location__map">
          <div className="location__map-frame">
            <iframe
              src={map.embed_url}
              title={map.map_title}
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