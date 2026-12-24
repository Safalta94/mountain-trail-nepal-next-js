import { PageHero } from "@/components/ui/page-hero";
import type { CmsPage } from "@/lib/api/cms-page";
import { getLink, stripParagraphs } from "@/lib/utils";

// Static: used for each banner field that is empty in the CMS.
const FALLBACK_HERO = {
  title: ["Find the experience", "that suits you"],
  description:
    "Browse all our day hikes, wellness treks, retreats, and cultural journeys across Nepal.",
  cta: { label: "Plan My Journey", href: "/contact" },
  image: "/images/services/yoga-hero.jpg",
  image_alt: "Woman meditating in a peaceful mountain setting",
};

interface ExperiencesHeroProps {
  page: CmsPage | null;
}

export function ExperiencesHero({ page }: ExperiencesHeroProps) {
  const hero = {
    title: page?.page_title || FALLBACK_HERO.title,
    description: stripParagraphs(page?.content) || FALLBACK_HERO.description,
    cta: {
      label: page?.button_text_1 || FALLBACK_HERO.cta.label,
      href: getLink(page?.click_link_1?.trim() ?? "", FALLBACK_HERO.cta.href),
    },
    image: page?.featured_image || FALLBACK_HERO.image,
    image_alt: page?.featured_image ? "" : FALLBACK_HERO.image_alt,
  };

  return <PageHero id="experiences-hero" hero={hero} />;
}
