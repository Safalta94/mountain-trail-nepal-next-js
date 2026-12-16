import Image from "next/image";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { HomepageJourneys } from "@/lib/api/homepage";

const CLOCK_ICON = "/images/clock.svg";

const FALLBACK_JOURNEYS: HomepageJourneys = {
  eyebrow: "Handpicked experiences",
  title: ["Journeys worth experiencing"],
  description:
    "Explore some of our selected experiences, carefully chosen for travelers looking to discover Nepal in a more meaningful way.",
  items: [
    {
      title: "Nagarkot Sunrise & Himalayan Ridge Hike",
      image: "/images/journeys/nagarkot.jpg",
      description:
        "Watch the sun rise over the Himalayas and follow a gentle ridge trail through villages and pine forest.",
      duration: "1 Day",
      level: "Easy",
      level_icon: "/images/easy.svg",
      href: "/experiences/nagarkot-sunrise-hike",
    },
    {
      title: "Shivapuri Forest & Monastery Nature Walk",
      image: "/images/journeys/shivapuri.jpg",
      description:
        "Walk quiet forest trails in Shivapuri National Park and spend peaceful moments at a hilltop monastery.",
      duration: "2 Days",
      level: "Moderate",
      level_icon: "/images/moderate.svg",
      href: "/experiences/shivapuri-nature-walk",
    },
    {
      title: "Pokhara Serenity Wellness Escape",
      image: "/images/journeys/pokhara.jpg",
      description:
        "Slow down by Phewa Lake with yoga, gentle walks, and restful days framed by Annapurna views.",
      duration: "4 Days",
      level: "Mindful",
      level_icon: "/images/mindful.svg",
      href: "/experiences/pokhara-wellness-escape",
    },
    {
      title: "Kathmandu Himalayan Yoga & Sound Retreat",
      image: "/images/journeys/kathmandu.jpg",
      description:
        "Reconnect with yoga, meditation, and sound healing in a calm retreat setting near Kathmandu.",
      duration: "8 Days",
      level: "Meditation",
      level_icon: "/images/meditation.svg",
      href: "/yoga-meditation-retreat-ghandruk", 
    },
  ],
};

interface JourneysSectionProps {
  journeys?: HomepageJourneys;
  id?: string;
  className?: string;
  variant?: "default" | "compact";
}

export function JourneysSection({
  journeys = FALLBACK_JOURNEYS,
  id = "journeys",
  className = "pt-0 md:pt-0",
  variant = "default",
}: JourneysSectionProps) {
  const isCompact = variant === "compact";

  return (
    <Section id={id} className={className}>
      {isCompact ? (
        <h2 className="journeys__heading">{journeys.title.join(" ")}</h2>
      ) : (
        <Reveal>
          <SectionHeading
            eyebrow={journeys.eyebrow}
            title={journeys.title}
            description={journeys.description}
          />
        </Reveal>
      )}

      <div className={`journeys__grid ${isCompact ? "" : "grid-centered-4"}`}>        {journeys.items.map((item, i) => (
          <Reveal key={item.href} className="h-full" delay={i * 150}>
            <div className="journeys__card">
              <Link href={item.href}>
                <div className="journeys__media">
                  <Image
                    src={item.image}
                    alt={`${item.title} in Nepal`}
                    fill
                    sizes="(min-width: 1024px) 322px, (min-width: 768px) 50vw, 100vw"
                  />
                </div>

                <div className="journeys__body">
                  <div className="journeys__meta">
                    <div className="journeys__meta-item journeys__meta-item--duration">
                      <Image
                        src={CLOCK_ICON}
                        alt="Duration"
                        width={14}
                        height={14}
                      />
                      <p>{item.duration}</p>
                    </div>

                    <div className="journeys__dot" aria-hidden="true" />

                    <div className="journeys__meta-item journeys__meta-item--level">
                      <Image
                        src={item.level_icon}
                        alt="Difficulty level"
                        width={16}
                        height={14}
                      />
                      <p>{item.level}</p>
                    </div>
                  </div>

                  <div className="journeys__text">
                    <h3>{item.title}</h3>
                    {item.description && <p>{item.description}</p>}
                  </div>
                </div>
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}