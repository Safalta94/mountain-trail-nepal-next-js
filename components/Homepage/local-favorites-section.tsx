import { SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { HomepageLocalFavorites } from "@/lib/api/homepage";
import { LocalFavoritesCarousel } from "@/modules/shared/components/homepage/local-favorites-carousel";

interface LocalFavoritesSectionProps {
  data?: HomepageLocalFavorites;
}

export function LocalFavoritesSection({ data }: LocalFavoritesSectionProps) {
  const pages = data?.pages || [];

  if (!data || !pages.length) return null;

  return (
    <section id="local-favorites" className="favorites__section">
      <div className="container pb-0!">
        <Reveal>
          <SectionHeading
            eyebrow={data.mini_title}
            title={data.main_title}
            description={data.short_content}
            textClassName="text-white"
            inlineTitle
            titleClassName="md:-mx-24 md:whitespace-nowrap"
          />
        </Reveal>
      </div>

      <div className="container pt-0! md:contents">
        <Reveal className="favorites__carousel-wrap" delay={150}>
          <LocalFavoritesCarousel items={pages} />
        </Reveal>
      </div>
    </section>
  );
}
