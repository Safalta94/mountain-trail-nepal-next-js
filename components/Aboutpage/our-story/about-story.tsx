import { SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { AboutStory } from "@/lib/api/about";
import { CmsImage } from "@/components/ui/cms-image";

interface AboutStorySectionProps {
  data?: AboutStory;
}

export function AboutStorySection({ data }: AboutStorySectionProps) {
  if (!data) return null;

  return (
    <section id="about-story" className="about-story__section">
      <div className="container">
        <div className="about-story__inner">
          <Reveal className="about-story__image">
            <CmsImage
              src={data.image_url}
              alt=""
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
          </Reveal>

          <div className="about-story__text">
            <div className="about-story__heading">
              <p className="about-eyebrow">{data.mini_title}</p>
              <SectionHeading
                as="h2"
                align="left"
                title={data.main_title}
                className="mb-0!"
              />
            </div>

            <Reveal className="about-story__body" delay={150}>
              <div
                className="contents"
                dangerouslySetInnerHTML={{ __html: data.short_content }}
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
