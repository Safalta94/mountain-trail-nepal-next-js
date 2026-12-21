import { Fragment } from "react";
import Image from "next/image";
import { CmsImage } from "@/components/ui/cms-image";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ResponsibleTourismTraveler } from "@/lib/api/responsible-tourism";

const GROUP_ICONS = {
  do: "/images/traveler-do.svg",
  dont: "/images/traveler-dont.svg",
} as const;

const FALLBACK_TRAVELER: ResponsibleTourismTraveler = {
  eyebrow: "Small actions, big difference",
  title: ["Be a thoughtful traveler"],
  description:
    "High altitude alpine environments and sacred valley settlements operate on fragile socio-ecological balances. These simple ethical standards are embedded into every trek orientation led by our Mountain Trail guides.",
  image: "/images/responsible-tourism/thoughtful-traveler.jpg",
  image_alt: "Hiker in a yellow jacket picking up a plastic bottle from the grass",
  groups: [
    {
      type: "do",
      title: "Do",
      items: [
        {
          title: "Respect local customs and traditions.",
          description:
            "Remove footwear before entering Buddhist gompas; dress modestly with shoulders and knees covered in holy sites.",
        },
        {
          title: "Support local businesses.",
          description:
            "Purchase directly from village weavers, family-run tea houses, and local bakeries to ensure capital reaches women and artisans directly.",
        },
        {
          title: "Keep natural places clean.",
          description:
            "Pack out all personal waste including biodegradable wipes and snack wrappers. Carry an airtight personal pocket trash sack.",
        },
        {
          title: "Ask before photographing people.",
          description:
            "Always seek verbal or non-verbal permission, particularly with children and meditating monks. Share the portrait preview with them.",
        },
      ],
    },
    {
      type: "dont",
      title: "Don't",
      items: [
        {
          title: "Leave rubbish on trails.",
          description:
            "Never discard food scraps, wet wipes, or batteries. What is carried up must return to Kathmandu for verified recycling.",
        },
        {
          title: "Disturb wildlife or natural habitats.",
          description:
            "Maintain distance from Himalayan musk deer, snow leopards, and blue sheep. Refrain from playing loudspeaker audio or using drones without permits.",
        },
        {
          title: "Disrespect cultural or religious sites.",
          description:
            "Never sit on carved sacred stones, do not point shoe soles at statues of the Buddha, and avoid walking counter-clockwise around stupas.",
        },
        {
          title: "Waste natural resources.",
          description:
            "Opt for solar-heated showers where available, turn off lodge lights, and conserve hot drinking water that relies on precious alpine fuel.",
        },
        {
          title: "Remove plants, stones, or cultural objects.",
          description:
            "Fossils, rare rhododendron cuttings, and engraved stones are integral to the geological and spiritual fabric. Leave all artifacts intact.",
        },
      ],
    },
  ],
};

interface ResponsibleTourismTravelerSectionProps {
  traveler?: ResponsibleTourismTraveler;
}

export function ResponsibleTourismTravelerSection({
  traveler = FALLBACK_TRAVELER,
}: ResponsibleTourismTravelerSectionProps) {
  return (
    <Section id="thoughtful-traveler" className="traveler__section">
      <div className="traveler__inner">
        <div className="traveler__left">
          <SectionHeading
            as="h2"
            align="left"
            eyebrow={traveler.eyebrow}
            title={traveler.title}
            description={traveler.description}
            className="mb-0!"
          />

          <Reveal className="traveler__image" delay={150}>
            <CmsImage
              src={traveler.image}
              alt={traveler.image_alt}
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
            />
          </Reveal>
        </div>

        <Reveal className="traveler__card" delay={150}>
          {traveler.groups.map((group, index) => (
            <Fragment key={group.type}>
              {index > 0 ? <hr className="traveler__divider" /> : null}

              <div className="traveler__group">
                <div className="traveler__group-head">
                  <Image
                    src={GROUP_ICONS[group.type]}
                    alt={`${group.title} icon`}
                    aria-hidden="true"
                    width={32}
                    height={32}
                  />
                  <h3>{group.title}</h3>
                </div>

                <ul className="traveler__list">
                  {group.items.map((item) => (
                    <li key={item.title} className="traveler__item">
                      <div className="traveler__item-head">
                        <span className="traveler__dot" aria-hidden="true" />
                        <p className="traveler__item-title">{item.title}</p>
                      </div>
                      <p className="traveler__item-text">{item.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Fragment>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}