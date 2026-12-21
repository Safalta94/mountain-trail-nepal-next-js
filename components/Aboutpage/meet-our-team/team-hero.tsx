import Image from "next/image";
import { SectionHeading } from "@/components/layouts/section";
import { Button } from "@/components/ui/button";
import { CmsImage } from "@/components/ui/cms-image";
import { Reveal } from "@/components/ui/reveal";
import type { MeetOurTeamPage } from "@/lib/api/meet-our-team";
import { getLink } from "@/lib/utils";

interface TeamHeroProps {
  page: MeetOurTeamPage | null;
}

export function TeamHero({ page }: TeamHeroProps) {
  return (
    <section id="team-hero" className="service-hero__section">
      <div className="service-hero__pattern">
        <Image
          src="/images/services/hero-pattern.svg"
          alt=""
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
              // Static Version: shown when the CMS can't be reached
              title={page?.page_title || "Meet the people who make every journey meaningful"}
              description={page?.content.replace(/<\/?p>/g, "").trim() || undefined}
              className="max-w-[600px] mb-0!"
              descriptionClassName="mt-6! md:mt-4!"
            />

            <Reveal delay={250}>
              <Button href={getLink(page?.click_link_1?.trim() ?? "", "/experiences")}>
                {page?.button_text_1 || "Explore All Experiences"}
              </Button>
            </Reveal>
          </div>

          <Reveal className="service-hero__image" delay={150}>
            <CmsImage
              src={page?.featured_image}
              // The title is the heading next to the image
              alt=""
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
