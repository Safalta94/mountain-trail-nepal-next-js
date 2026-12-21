import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { Itinerary } from "@/lib/api/itinerary";
import { getListItems } from "@/lib/utils";

interface OverviewSectionProps {
  data: Pick<Itinerary, "content" | "highlights">;
}

export function OverviewSection({ data }: OverviewSectionProps) {
  const highlights = getListItems(data.highlights);

  return (
    <section id="trip-overview" className="overview__section">
      {data.content && (
        <Reveal className="overview__block">
          <h2 className="overview__title">Trip overview</h2>
          <div
            className="trip-content"
            dangerouslySetInnerHTML={{ __html: data.content }}
          />
        </Reveal>
      )}

      {highlights.length > 0 && (
        <Reveal className="overview__block">
          <h2 className="overview__title">Highlights</h2>

          <ul className="overview__highlights">
            {highlights.map((item) => (
              <li key={item}>
                <Image
                  src="/images/itinerary/badge-check.svg"
                  alt="Checkmark badge"
                  aria-hidden="true"
                  width={15}
                  height={15}
                  className="overview__check"
                />
                <span dangerouslySetInnerHTML={{ __html: item }} />
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </section>
  );
}
