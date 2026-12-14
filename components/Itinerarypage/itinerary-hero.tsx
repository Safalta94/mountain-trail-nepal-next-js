import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ItineraryHero } from "@/lib/api/itinerary";
import { ItineraryHeroGallery } from "@/modules/shared/components/itinerary/itinerary-hero-gallery";

const FALLBACK_HERO: ItineraryHero = {
  back: { label: "Back", href: "/experiences" },
  eyebrow: "Yoga, Meditation & Spirituality,",
  title: "2 Nights 3 days yoga & meditation retreat in ghandruk",
  description:
    "Want to reconnect with yourself in the Himalayas? Experience a 3-day mindful sanctuary high in the Annapurna foothills with ancient stone alleys, sunrise pranayama, singing bowl resonance, and warm Gurung hospitality.",
  images: [
    {
      src: "/images/itinerary/hero-1.jpg",
      alt: "Woman meditating on a yoga mat",
    },
    {
      src: "/images/itinerary/hero-2.jpg",
      alt: "Meditation in a quiet living room",
    },
    {
      src: "/images/itinerary/hero-3.jpg",
      alt: "Group stretching in a yoga class",
    },
    {
      src: "/images/itinerary/hero-4.jpg",
      alt: "Outdoor group yoga session",
    },
  ],
  download_href: null,
};

const ACTIONS = [
  { name: "download", label: "Download itinerary" },
  { name: "heart", label: "Save to favorites" },
  { name: "share", label: "Share this trip" },
] as const;

interface ItineraryHeroSectionProps {
  hero?: ItineraryHero;
}

export function ItineraryHeroSection({
  hero = FALLBACK_HERO,
}: ItineraryHeroSectionProps) {
  const images = hero.images.slice(0, 4);
  return (
    <section id="itinerary-hero" className="itinerary-hero__section">
      <div className="container-med">
        <div className="itinerary-hero__top">
          <Reveal>
            <Link href={hero.back.href} className="itinerary-hero__back">
              <Image
                src="/images/itinerary/back.svg"
                alt="Back arrow"
                aria-hidden="true"
                width={12}
                height={10}
              />
              <span>{hero.back.label}</span>
            </Link>
          </Reveal>

          <div className="itinerary-hero__head">
            <SectionHeading
              as="h1"
              align="left"
              eyebrow={hero.eyebrow}
              title={hero.title}
              description={hero.description}
              inlineTitle
              className="max-w-[750px] mb-0!"
            />

            <Reveal className="itinerary-hero__actions" delay={250}>
              {ACTIONS.map(({ name, label }) => {
                const icon = (
                  <Image
                    src={`/images/itinerary/${name}.svg`}
                    alt={`${label} icon`}
                    aria-hidden="true"
                    width={18}
                    height={16}
                  />
                );

                return name === "download" && hero.download_href ? (
                  <a
                    key={name}
                    href={hero.download_href}
                    download
                    className="itinerary-hero__action"
                    aria-label={label}
                  >
                    {icon}
                  </a>
                ) : (
                  <button
                    key={name}
                    type="button"
                    className="itinerary-hero__action"
                    aria-label={label}
                  >
                    {icon}
                  </button>
                );
              })}
            </Reveal>
          </div>
        </div>

        <ItineraryHeroGallery images={images} />
      </div>
    </section>
  );
}