import { Fragment } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { Itinerary } from "@/lib/api/itinerary";
import { getListItems } from "@/lib/utils";

interface InclusionsSectionProps {
  data: Pick<Itinerary, "includes" | "excludes">;
}

export function InclusionsSection({ data }: InclusionsSectionProps) {
  const lists = [
    { label: "Included", icon: "check", items: getListItems(data.includes) },
    { label: "Not included", icon: "cross", items: getListItems(data.excludes) },
  ].filter((list) => list.items.length);

  if (!lists.length) return null;

  return (
    <Reveal className="inclusions__section">
      <section id="inclusions" className="contents">
        <h2 className="overview__title">
          What&apos;s included &amp; what&apos;s not included
        </h2>

        <div className="inclusions__lists">
          {lists.map(({ label, icon, items }, i) => (
            <Fragment key={label}>
              {i > 0 && <hr className="inclusions__divider" />}

              <ul className="inclusions__list" aria-label={label}>
                {items.map((item) => (
                  <li key={item}>
                    <span className={`inclusions__icon inclusions__icon--${icon}`}>
                      <Image
                        src={`/images/inclusions/${icon}.svg`}
                        alt={label}
                        aria-hidden="true"
                        width={9}
                        height={8}
                      />
                    </span>
                    <span
                      className="inclusions__text"
                      dangerouslySetInnerHTML={{ __html: item }}
                    />
                  </li>
                ))}
              </ul>
            </Fragment>
          ))}
        </div>
      </section>
    </Reveal>
  );
}
