import Image from "next/image";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Button } from "@/components/ui/button";
import { DriftMedia } from "@/components/ui/drift-media";
import { Reveal } from "@/components/ui/reveal";
import type { HomepageExperiences } from "@/lib/api/homepage";
import { getLink } from "@/lib/utils";

interface ExperiencesSectionProps {
  data?: HomepageExperiences;
}

export function ExperiencesSection({ data }: ExperiencesSectionProps) {
  const items = data?.select_services || [];

  if (!data || !items.length) return null;

  return (
    <Section id="experiences" className="experiences__section">
      <div className="experiences__leaf experiences__leaf--left">
        <Image
          src="/images/leaf-left.svg"
          alt=""
          aria-hidden="true"
          width={239}
          height={253}
        />
      </div>

      <div className="experiences__leaf experiences__leaf--right">
        <Image
          src="/images/leaf-right.svg"
          alt=""
          aria-hidden="true"
          width={183}
          height={183}
        />
      </div>

      <Reveal>
        <SectionHeading
          eyebrow={data.mini_title}
          title={data.main_title}
          description={data.short_content}
        />
      </Reveal>

      <div className="experiences__grid grid-centered-3">
        {items.map((item, i) => (
          <Reveal
            as="article"
            key={item.page.id}
            className="experiences__card"
            delay={(i % 3) * 150}
          >
            <Link href={`/${item.page.slug}`} className="experiences__card-link">
              <DriftMedia className="experiences__media">
                <div className="experiences__drift">
                  {item.page.featured_image && (
                    <Image
                      src={item.page.featured_image}
                      alt={item.page.title}
                      fill
                      sizes="(min-width: 1024px) 437px, (min-width: 768px) 50vw, 100vw"
                    />
                  )}
                </div>

                <div className="experiences__badge">
                  {item.taxonomy.count}{" "}
                  {item.taxonomy.count === 1 ? "Trip" : "Trips"}
                </div>
              </DriftMedia>

              <div className="experiences__body">
                <div className="experiences__text">
                  <h2 dangerouslySetInnerHTML={{ __html: item.page.title }} />
                  {item.page.excerpt && (
                    <p dangerouslySetInnerHTML={{ __html: item.page.excerpt }} />
                  )}
                </div>

                <div className="experiences__link">
                  <div className="experiences__link-inner">
                    <span>Explore More</span>
                    <svg
                      width={12}
                      height={12}
                      viewBox="0 0 12 12"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 6h10M6.5 1.5 11 6l-4.5 4.5"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal className="experiences__cta">
        <Button href={getLink(data.click_link_1, "/experiences")}>
          {data.button_text_1}
        </Button>
      </Reveal>
    </Section>
  );
}
