import Image from "next/image";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ResponsibleTourismValues } from "@/lib/api/responsible-tourism";

const FALLBACK_VALUES: ResponsibleTourismValues = {
  eyebrow: "What we stand for",
  title: ["Travel thoughtfully.", "make a difference."],
  items: [
    {
      title: "Protect Nature",
      description:
        "Respect natural environments, reduce waste, and help keep trails and destinations clean.",
      image: "/images/responsible-tourism/protect-nature.jpg",
      image_alt: "Mountain valley landscape with a town below",
    },
    {
      title: "Respect Local Culture",
      description:
        "Appreciate local traditions, customs, beliefs, and ways of life.",
      image: "/images/responsible-tourism/respect-culture.jpg",
      image_alt: "Local women sitting together and cooking outdoors",
    },
    {
      title: "Support Local Communities",
      description:
        "Encourage local businesses, guides, artisans, and community-based experiences.",
      image: "/images/responsible-tourism/support-communities.jpg",
      image_alt: "Two local women weaving together",
    },
    {
      title: "Respect Wildlife",
      description:
        "Observe animals responsibly and avoid disturbing their natural habitats.",
      image: "/images/responsible-tourism/respect-wildlife.jpg",
      image_alt: "Rhino beside a forest trail with a safari jeep",
    },
    {
      title: "Travel Mindfully",
      description:
        "Make thoughtful choices that respect destinations and the people around you.",
      image: "/images/responsible-tourism/travel-mindfully.jpg",
      image_alt: "Sunset over mountains and a temple rooftop",
    },
    {
      title: "Value Local Knowledge",
      description:
        "Recognize the experience and knowledge of local guides and communities.",
      image: "/images/responsible-tourism/value-knowledge.jpg",
      image_alt: "Woman meditating in a yoga pose",
    },
  ],
};

interface ResponsibleTourismValuesSectionProps {
  values?: ResponsibleTourismValues;
}

export function ResponsibleTourismValuesSection({
  values = FALLBACK_VALUES,
}: ResponsibleTourismValuesSectionProps) {
  return (
    <Section id="what-we-stand-for" className="values__section">
      <SectionHeading
        as="h2"
        eyebrow={values.eyebrow}
        title={values.title}
      />

      <div className="values__grid">
        {values.items.map((item, i) => (
          <Reveal
            as="article"
            key={item.title}
            className="values__card"
            delay={(i % 3) * 150}
          >
            <div className="values__media">
              <Image
                src={item.image}
                alt={item.image_alt}
                fill
                sizes="(min-width: 1024px) 437px, (min-width: 768px) 50vw, 100vw"
              />
            </div>

            <div className="values__text">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}