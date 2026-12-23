import { PageHero } from "@/components/ui/page-hero";
import type { CmsPage } from "@/lib/api/cms-page";
import { getLink, stripParagraphs } from "@/lib/utils";

interface CmsPageHeroProps {
  id: string;
  page: CmsPage | null;
  fallbackTitle?: string;
}

export function CmsPageHero({
  id,
  page,
  fallbackTitle = "More than a journey, it’s a way to reconnect",
}: CmsPageHeroProps) {
  return (
    <PageHero
      id={id}
      hero={{
        title: page?.page_title || fallbackTitle,
        description: stripParagraphs(page?.content) || undefined,
        cta: page?.button_text_1
          ? {
              label: page.button_text_1,
              href: getLink(page.click_link_1?.trim() ?? "", "/experiences"),
            }
          : undefined,
        image: page?.featured_image || "",
        image_alt: "",
      }}
    />
  );
}
