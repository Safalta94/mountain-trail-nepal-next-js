import { SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { AboutPhilosophy } from "@/lib/api/about";
import { CmsImage } from "@/components/ui/cms-image";

interface AboutPhilosophySectionProps {
  data?: AboutPhilosophy;
}

export function AboutPhilosophySection({ data }: AboutPhilosophySectionProps) {
  if (!data) return null;

  return (
    <section id="about-philosophy" className="about-philosophy__section">
      <div className="container">
        <div className="about-philosophy__inner">
          <div className="about-philosophy__heading">
            <p className="about-eyebrow">{data.mini_title}</p>
            <SectionHeading
              as="h2"
              align="left"
              title={data.main_title}
              className="mb-0!"
            />
          </div>

          <ul className="about-philosophy__list">
            {data.philosophy_details.map((item, index) => (
              <li key={item.pd_title}>
                <Reveal
                  className="about-philosophy__card"
                  delay={index * 100}
                >
                  <CmsImage
                    src={item.pd_image_icon}
                    alt=""
                    aria-hidden="true"
                    width={89}
                    height={89}
                    className="about-philosophy__icon"
                  />
                  <div className="about-philosophy__text">
                    <h3 dangerouslySetInnerHTML={{ __html: item.pd_title }} />
                    <p
                      dangerouslySetInnerHTML={{
                        __html: item.pd_short_content,
                      }}
                    />
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
