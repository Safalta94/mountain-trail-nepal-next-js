import Image from "next/image";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Button } from "@/components/ui/button";
import { DriftMedia } from "@/components/ui/drift-media";
import { Reveal } from "@/components/ui/reveal";
import type { ServiceTrips } from "@/lib/api/service";
import { decodeHtml, formatPrice } from "@/lib/utils";

const CLOCK_ICON = "/images/services/clock.svg";
// Static Version: not in the API (one icon for every level)
const LEVEL_ICON = "/images/services/footsteps.svg";

/** The API sends a number, a numeric string, or "" when empty */
function parsePrice(price: number | string | null): number | null {
  const value = typeof price === "number" ? price : Number(price);
  return Number.isFinite(value) && value > 0 ? value : null;
}

/** "4" -> "4 Days", "1" -> "1 Day" */
function formatDuration(duration: string) {
  const days = Number(duration);
  if (!days) return duration;
  return `${days} ${days === 1 ? "Day" : "Days"}`;
}

interface ServiceTripsSectionProps {
  data?: ServiceTrips | false | null;
}

export function ServiceTripsSection({ data }: ServiceTripsSectionProps) {
  const trips = (data && data.trips) || [];

  if (!data || !trips.length) return null;

  return (
    <Section id="trips" className="service-trips__section">
      <Reveal>
        <SectionHeading
          title={data.main_title}
          description={data.short_content || undefined}
          className="mb-6! md:mb-[52px]!"
        />
      </Reveal>

      <div className="service-trips__grid">
        {trips.map((trip, i) => {
          // Plain text for the alt and aria-label
          const title = decodeHtml(trip.title);
          const href = `/${trip.slug}`;
          const image = trip.featured_image;
          const level = (trip.trip_level || [])[0]?.name;
          const price = parsePrice(trip.price);
          const duration = trip.trip_duration?.trim();
          const tags = Array.isArray(trip.trip_activities)
            ? trip.trip_activities.map((activity) => activity.name)
            : [];

          return (
            <Reveal
              as="article"
              key={trip.id}
              className="service-trips__card"
              delay={(i % 3) * 150}
            >
              <DriftMedia className="service-trips__media">
                {image && (
                  <Link
                    href={href}
                    className="contents"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <div className="service-trips__drift">
                      <Image
                        src={image.url}
                        alt={image.alt || title}
                        fill
                        sizes="(min-width: 1024px) 437px, (min-width: 768px) 50vw, 100vw"
                      />
                    </div>
                  </Link>
                )}

                <div className="service-trips__badges">
                  {duration && (
                    <span className="service-trips__badge">
                      <Image
                        src={CLOCK_ICON}
                        alt=""
                        aria-hidden="true"
                        width={14}
                        height={14}
                      />
                      <span>{formatDuration(duration)}</span>
                    </span>
                  )}
                  {level && (
                    <span className="service-trips__badge">
                      <Image
                        src={LEVEL_ICON}
                        alt=""
                        aria-hidden="true"
                        width={14}
                        height={14}
                      />
                      <span>{level}</span>
                    </span>
                  )}
                </div>
              </DriftMedia>

              <div className="service-trips__body">
                <div className="service-trips__top">
                  {tags.length > 0 && (
                    <ul className="service-trips__tags">
                      {tags.map((tag) => (
                        <li
                          key={tag}
                          className="service-trips__tag"
                          dangerouslySetInnerHTML={{ __html: tag }}
                        />
                      ))}
                    </ul>
                  )}
                  <h3>
                    <Link href={href}>
                      <span dangerouslySetInnerHTML={{ __html: trip.title }} />
                    </Link>
                  </h3>
                </div>

                <div className="service-trips__divider" aria-hidden="true" />

                <div className="service-trips__footer">
                  <div className="service-trips__price">
                    {price ? (
                      <>
                        <span className="service-trips__price-label">From</span>
                        <p className="service-trips__price-amount">
                          <span className="service-trips__price-value">
                            ${formatPrice(price)}
                          </span>
                          <span className="service-trips__price-unit">
                            USD / Person
                          </span>
                        </p>
                      </>
                    ) : (
                      <p className="service-trips__price-amount">
                        <span className="service-trips__price-value">
                          Price on request
                        </span>
                      </p>
                    )}
                  </div>

                  <Button
                    href={href}
                    className="service-trips__btn"
                    aria-label={`View details: ${title}`}
                  >
                    View Details
                  </Button>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
