import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { ItineraryGear } from "@/lib/api/itinerary";
import { getListItems } from "@/lib/utils";

interface PackingSectionProps {
  data?: ItineraryGear;
}

export function PackingSection({ data }: PackingSectionProps) {
  const items = data?.details || [];

  if (!data || !items.length) return null;

  // Two masonry columns from 640px up: left = 0, 2, 4, 6 and right = 1, 3, 5, 7.
  // Below that the columns collapse and `order` restores the original sequence.
  const columns = [
    items.filter((_, i) => i % 2 === 0),
    items.filter((_, i) => i % 2 === 1),
  ];

  return (
    <section id="packing" className="packing__section">
      <Reveal className="packing__intro">
        <h2 className="overview__title">Packing Essentials</h2>
        {data.short_content && (
          <p className="packing__description">{data.short_content}</p>
        )}
      </Reveal>

      <div className="packing__grid">
        {columns.map((column, colIndex) => (
          <div key={colIndex} className="packing__column">
            {column.map(({ gear, short_description }, i) => {
              const index = i * 2 + colIndex; // position in the original list

              return (
                <div key={gear.id} style={{ order: index }}>
                  <Reveal delay={index * 100}>
                    <div className="packing__card">
                      <div className="packing__card-head">
                        <span className="packing__card-icon">
                          {gear.featured_image && (
                            <Image
                              src={gear.featured_image}
                              alt=""
                              width={20}
                              height={20}
                            />
                          )}
                        </span>
                        <h3
                          className="packing__card-title"
                          dangerouslySetInnerHTML={{ __html: gear.title }}
                        />
                      </div>

                      <ul className="packing__list">
                        {getListItems(short_description || gear.content).map((item) => (
                          <li key={item}>
                            <Image
                              src="/images/packing/pointer.svg"
                              alt=""
                              aria-hidden="true"
                              width={19}
                              height={16}
                              className="packing__pointer"
                            />
                            <span dangerouslySetInnerHTML={{ __html: item }} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
