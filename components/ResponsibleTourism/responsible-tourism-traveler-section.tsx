import { Fragment } from "react";
import Image from "next/image";
import { CmsImage } from "@/components/ui/cms-image";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ResponsibleTourismActions } from "@/lib/api/responsible-tourism";
import { getListItems } from "@/lib/utils";

const TRAVELER_IMAGE = "/images/responsible-tourism/thoughtful-traveler.jpg";

function toItem(html: string) {
  const [title, ...description] = html.split(/<br\s*\/?>/);
  return { title: title.trim(), description: description.join(" ").trim() };
}

interface ResponsibleTourismTravelerSectionProps {
  data?: ResponsibleTourismActions;
}

export function ResponsibleTourismTravelerSection({
  data,
}: ResponsibleTourismTravelerSectionProps) {
  if (!data) return null;

  const groups = [
    {
      title: "Do",
      icon: "/images/traveler-do.svg",
      items: getListItems(data.what_to_do).map(toItem),
    },
    {
      title: "Don't",
      icon: "/images/traveler-dont.svg",
      items: getListItems(data.what_not_to_do).map(toItem),
    },
  ].filter((group) => group.items.length > 0);

  return (
    <Section id="thoughtful-traveler" className="traveler__section">
      <div className="traveler__inner">
        <div className="traveler__left">
          <SectionHeading
            as="h2"
            align="left"
            eyebrow={data.mini_title}
            title={data.main_title}
            description={data.short_content}
            className="mb-0!"
          />

          <Reveal className="traveler__image" delay={150}>
            <CmsImage
              src={TRAVELER_IMAGE}
              alt="Hiker in a yellow jacket picking up a plastic bottle from the grass"
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
            />
          </Reveal>
        </div>

        {groups.length > 0 && (
          <Reveal className="traveler__card" delay={150}>
            {groups.map((group, index) => (
              <Fragment key={group.title}>
                {index > 0 && <hr className="traveler__divider" />}

                <div className="traveler__group">
                  <div className="traveler__group-head">
                    <Image
                      src={group.icon}
                      alt=""
                      aria-hidden="true"
                      width={32}
                      height={32}
                    />
                    <h3>{group.title}</h3>
                  </div>

                  <ul className="traveler__list">
                    {group.items.map((item, i) => (
                      <li key={i} className="traveler__item">
                        <div className="traveler__item-head">
                          <span className="traveler__dot" aria-hidden="true" />
                          <p
                            className="traveler__item-title"
                            dangerouslySetInnerHTML={{ __html: item.title }}
                          />
                        </div>
                        {item.description && (
                          <p
                            className="traveler__item-text"
                            dangerouslySetInnerHTML={{ __html: item.description }}
                          />
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </Fragment>
            ))}
          </Reveal>
        )}
      </div>
    </Section>
  );
}
