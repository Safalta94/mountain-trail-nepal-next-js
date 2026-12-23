import { CmsImage } from "@/components/ui/cms-image";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ResponsibleTourismValues } from "@/lib/api/responsible-tourism";
import { stripParagraphs } from "@/lib/utils";

interface ResponsibleTourismValuesSectionProps {
  data?: ResponsibleTourismValues;
}

export function ResponsibleTourismValuesSection({
  data,
}: ResponsibleTourismValuesSectionProps) {
  const services = (data && data.services) || [];

  if (!data || !services.length) return null;

  return (
    <Section id="what-we-stand-for" className="values__section">
      <SectionHeading
        as="h2"
        eyebrow={data.mini_title}
        title={data.main_title}
      />

      <div className="values__grid grid-centered-3">
        {services.map((service, i) => (
          <Reveal
            as="article"
            key={service.id}
            className="values__card"
            delay={(i % 3) * 150}
          >
            <Link href={`/${service.slug}`}>
              <div className="values__media">
                <CmsImage
                  src={service.featured_image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 437px, (min-width: 768px) 50vw, 100vw"
                />
              </div>

              <div className="values__text">
                <h3 dangerouslySetInnerHTML={{ __html: service.title }} />
                <p
                  dangerouslySetInnerHTML={{
                    __html: stripParagraphs(service.short_content),
                  }}
                />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
