import Image from "next/image";
import { SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { AboutPhilosophy } from "@/lib/api/about";

const FALLBACK_PHILOSOPHY: AboutPhilosophy = {
  eyebrow: "Our philosophy",
  title: ["Travel With Purpose.", "Experience With Meaning."],
  items: [
    {
      title: "Connection With Nature",
      description:
        "Find inspiration and balance through meaningful time outdoors. Our journeys take you through pristine rhododendron forests, crisp glaciated ridges, and alpine meadows where silence allows genuine restoration.",
      icon: "/images/about/nature.svg",
    },
    {
      title: "Authentic Connections",
      description:
        "Experience local traditions, communities, and authentic ways of life. We lodge in village homestays, break bread with Tamang and Gurung elders, and foster direct cultural exchanges rooted in dignity and mutual respect.",
      icon: "/images/about/authentic.svg",
    },
    {
      title: "Mindful Living",
      description:
        "Make deliberate space for wellness, relaxation, and self-discovery. Each day blends gentle yoga sessions, Himalayan sound vibrations, organic mountain nourishment, and moments of unhurried monastery contemplation.",
      icon: "/images/about/mindful.svg",
    },
    {
      title: "Meaningful Exploration",
      description:
        "Discover Nepal through experiences that stay with you long after the journey ends. We focus on unmapped viewpoints, conscious walking rhythms, and profound environmental stewardship that leaves every mountain trail pristine.",
      icon: "/images/about/exploration.svg",
    },
  ],
};

interface AboutPhilosophySectionProps {
  philosophy?: AboutPhilosophy;
}

export function AboutPhilosophySection({
  philosophy = FALLBACK_PHILOSOPHY,
}: AboutPhilosophySectionProps) {
  return (
    <section id="about-philosophy" className="about-philosophy__section">
      <div className="container">
        <div className="about-philosophy__inner">
          <div className="about-philosophy__heading">
            <p className="about-eyebrow">{philosophy.eyebrow}</p>
            <SectionHeading
              as="h2"
              align="left"
              title={philosophy.title}
              className="mb-0!"
            />
          </div>

          <ul className="about-philosophy__list">
            {philosophy.items.map((item, index) => (
              <li key={item.title}>
                <Reveal
                  className="about-philosophy__card"
                  delay={index * 100}
                >
                  <Image
                    src={item.icon}
                    alt={`${item.title} icon`}
                    aria-hidden="true"
                    width={89}
                    height={89}
                    className="about-philosophy__icon"
                  />
                  <div className="about-philosophy__text">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}