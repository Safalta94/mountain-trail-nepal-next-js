import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/layouts/section";
import type { HomepageAboutUs } from "@/lib/api/homepage";
import { CmsImage } from "@/components/ui/cms-image";

interface FeaturesBarSectionProps {
  data?: HomepageAboutUs;
}

export function FeaturesBarSection({ data }: FeaturesBarSectionProps) {
  const items = data?.about_us_details || [];

  if (!items.length) return null;

  return (
    <Section className="features-bar__section" aria-label="Why book with us">
      <div className="features-bar__list">
        <ul>
          {items.map((item, i) => (
            <Reveal as="li" key={`${item.aud_title}-${i}`} delay={i * 150}>
              <div className="features-bar__icon">
                <CmsImage
                  src={item.aud_image_icon}
                  alt=""
                  width={22}
                  height={22}
                />
              </div>

              <div className="features-bar__text">
                <p>{item.aud_title}</p>
                <p>{item.aud_short_content}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
