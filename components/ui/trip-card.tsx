import Image from "next/image";
import Link from "next/link";
import type { HandpickedTrip } from "@/lib/api/homepage";

/** Local icons used when a CMS trip level has no icon of its own. */
const LEVEL_ICONS: Record<string, string> = {
  easy: "/images/easy.svg",
  moderate: "/images/moderate.svg",
  mindful: "/images/mindful.svg",
  meditation: "/images/meditation.svg",
};

/** Trip card shared by the homepage, trip, experiences and destinations pages. */
export function TripCard({ trip }: { trip: HandpickedTrip }) {
  const level = trip.trip_levels ? trip.trip_levels[0] : undefined;
  const levelIcon = level && (level.icon || LEVEL_ICONS[level.slug]);

  return (
    <Link href={trip.href ?? `/${trip.slug}`}>
      <div className="journeys__media">
        {trip.featured_image && (
          <Image
            src={trip.featured_image}
            alt=""
            fill
            sizes="(min-width: 1024px) 322px, (min-width: 768px) 50vw, 100vw"
          />
        )}
      </div>

      <div className="journeys__body">
        <div className="journeys__meta">
          {trip.duration && (
            <div className="journeys__meta-item journeys__meta-item--duration">
              <Image
                src="/images/clock.svg"
                alt="Duration"
                width={14}
                height={14}
              />
              <p>{trip.duration.trim()}</p>
            </div>
          )}

          {trip.duration && level && (
            <div className="journeys__dot" aria-hidden="true" />
          )}

          {level && (
            <div className="journeys__meta-item journeys__meta-item--level">
              {levelIcon && (
                <Image src={levelIcon} alt="" width={16} height={14} />
              )}
              <p>{level.name}</p>
            </div>
          )}
        </div>

        <div className="journeys__text">
          <h3 dangerouslySetInnerHTML={{ __html: trip.title }} />
          {trip.excerpt && (
            <p dangerouslySetInnerHTML={{ __html: trip.excerpt }} />
          )}
        </div>
      </div>
    </Link>
  );
}
