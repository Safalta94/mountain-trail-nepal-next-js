import Image from "next/image";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Button } from "@/components/ui/button";
import { DriftMedia } from "@/components/ui/drift-media";
import { Reveal } from "@/components/ui/reveal";
import type { ServiceTrips } from "@/lib/api/service";

const CLOCK_ICON = "/images/services/clock.svg";

const FALLBACK_TRIPS: ServiceTrips = {
  eyebrow: "",
  title: ["Spiritual retreats", "& mindful expeditions"],
  description:
    "Each itinerary integrates experienced teachers, nourishing organic sattvic cuisine, private transfers, and carefully chosen lodges with panoramic sanctuary views.",
  items: [
    {
      title: "Yoga & Meditation Retreat in Ghandruk Village",
      image: "/images/services/trip-meditation.jpg",
      duration: "1 Day",
      level: "Easy",
      level_icon: "/images/services/footsteps.svg",
      tags: ["Boat Meditation", "Ayurvedic Meals"],
      price: 290,
      href: "/2-nights-3-days-yoga-meditation-retreat-in-ghandruk",
    },
    {
      title: "Yoga & Meditation Retreat in Ghandruk Village",
      image: "/images/services/trip-yoga-group.jpg",
      duration: "1 Day",
      level: "Easy",
      level_icon: "/images/services/footsteps.svg",
      tags: ["Boat Meditation", "Ayurvedic Meals"],
      price: 290,
      href: "/2-nights-3-days-yoga-meditation-retreat-in-ghandruk",
    },
    {
      title: "Yoga & Meditation Retreat in Ghandruk Village",
      image: "/images/services/trip-meditation.jpg",
      duration: "1 Day",
      level: "Easy",
      level_icon: "/images/services/footsteps.svg",
      tags: ["Boat Meditation", "Ayurvedic Meals"],
      price: 290,
      href: "/2-nights-3-days-yoga-meditation-retreat-in-ghandruk",
    },
    {
      title: "Yoga & Meditation Retreat in Ghandruk Village",
      image: "/images/services/trip-hiking.jpg",
      duration: "1 Day",
      level: "Easy",
      level_icon: "/images/services/footsteps.svg",
      tags: ["Boat Meditation", "Ayurvedic Meals"],
      price: 290,
      href: "/2-nights-3-days-yoga-meditation-retreat-in-ghandruk",
    },
    {
      title: "Yoga & Meditation Retreat in Ghandruk Village",
      image: "/images/services/trip-meditation.jpg",
      duration: "1 Day",
      level: "Easy",
      level_icon: "/images/services/footsteps.svg",
      tags: ["Boat Meditation", "Ayurvedic Meals"],
      price: 290,
      href: "/2-nights-3-days-yoga-meditation-retreat-in-ghandruk",
    },
    {
      title: "Yoga & Meditation Retreat in Ghandruk Village",
      image: "/images/services/trip-meditation.jpg",
      duration: "1 Day",
      level: "Easy",
      level_icon: "/images/services/footsteps.svg",
      tags: ["Boat Meditation", "Ayurvedic Meals"],
      price: 290,
      href: "/2-nights-3-days-yoga-meditation-retreat-in-ghandruk",
    },
  ],
};

interface ServiceTripsSectionProps {
  trips?: ServiceTrips;
}

export function ServiceTripsSection({
  trips = FALLBACK_TRIPS,
}: ServiceTripsSectionProps) {
  return (
    <Section id="trips" className="service-trips__section">
      <Reveal>
        <SectionHeading
          eyebrow={trips.eyebrow || undefined}
          title={trips.title}
          description={trips.description || undefined}
          className="mb-6! md:mb-[52px]!"
        />
      </Reveal>

      <div className="service-trips__grid">
        {trips.items.map((item, i) => (
          <Reveal
            as="article"
            key={`${item.href}-${i}`}
            className="service-trips__card"
            delay={(i % 3) * 150}
          >
            <DriftMedia className="service-trips__media">
              <Link
                href={item.href}
                className="contents"
                tabIndex={-1}
                aria-hidden="true"
              >
                <div className="service-trips__drift">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 437px, (min-width: 768px) 50vw, 100vw"
                  />
                </div>
              </Link>

              <div className="service-trips__badges">
                <span className="service-trips__badge">
                  <Image
                    src={CLOCK_ICON}
                    alt="Clock icon"
                    aria-hidden="true"
                    width={14}
                    height={14}
                  />
                  <span>{item.duration}</span>
                </span>
                <span className="service-trips__badge">
                  <Image
                    src={item.level_icon}
                    alt="Difficulty icon"
                    aria-hidden="true"
                    width={14}
                    height={14}
                  />
                  <span>{item.level}</span>
                </span>
              </div>
            </DriftMedia>

            <div className="service-trips__body">
              <div className="service-trips__top">
                {item.tags.length > 0 ? (
                  <ul className="service-trips__tags">
                    {item.tags.map((tag) => (
                      <li key={tag} className="service-trips__tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <h3>
                  <Link href={item.href}>{item.title}</Link>
                </h3>
              </div>

              <div className="service-trips__divider" aria-hidden="true" />

              <div className="service-trips__footer">
                <div className="service-trips__price">
                  <span className="service-trips__price-label">From</span>
                  <p className="service-trips__price-amount">
                    <span className="service-trips__price-value">
                      ${item.price}
                    </span>
                    <span className="service-trips__price-unit">
                      USD / Person
                    </span>
                  </p>
                </div>

                <Button
                  href={item.href}
                  className="service-trips__btn"
                  aria-label={`View details: ${item.title}`}
                >
                  View Details
                </Button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}