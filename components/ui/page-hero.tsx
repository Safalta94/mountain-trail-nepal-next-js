import Image from "next/image";
import { CmsImage } from "@/components/ui/cms-image";
import { SectionHeading } from "@/components/layouts/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

interface PageHeroProps {
  id: string;
  hero: {
    title: string | string[];
    description?: string;
    cta: { label: string; href: string };
    image: string;
    image_alt: string;
  };
}

/** Hero shared by the blog, about, service and responsible tourism pages. */
export function PageHero({ id, hero }: PageHeroProps) {
  return (
    <section id={id} className="service-hero__section">
      <div className="service-hero__pattern">
        <Image
          src="/images/services/hero-pattern.svg"
          alt="Decorative pattern"
          aria-hidden="true"
          width={342}
          height={342}
        />
      </div>

      <div className="container">
        <div className="service-hero__inner">
          <div className="service-hero__text">
            <SectionHeading
              as="h1"
              align="left"
              title={hero.title}
              description={hero.description}
              className="max-w-[600px] mb-0!"
              descriptionClassName="mt-6! md:mt-4!"
            />

            <Reveal delay={250}>
              <Button href={hero.cta.href}>{hero.cta.label}</Button>
            </Reveal>
          </div>

          <Reveal className="service-hero__image" delay={150}>
            <CmsImage
              src={hero.image}
              alt={hero.image_alt}
              fill
              priority
              sizes="(min-width: 1024px) 523px, 100vw"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
