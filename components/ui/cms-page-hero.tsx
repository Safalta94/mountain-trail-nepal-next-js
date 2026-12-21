import { PageHero } from "@/components/ui/page-hero";
import type { CmsPage } from "@/lib/api/cms-page";
import { getLink } from "@/lib/utils";

interface CmsPageHeroProps {
  id: string;
  page: CmsPage | null;
}

/** The hero of a CMS page (Our Story, Why Choose Us). */
export function CmsPageHero({ id, page }: CmsPageHeroProps) {
  return (
    <PageHero
      id={id}
      hero={{
        // Static Version: shown when the CMS can't be reached
        title: page?.page_title || "More than a journey, it’s a way to reconnect",
        description: page?.content.replace(/<\/?p>/g, "").trim() || undefined,
        cta: {
          label: page?.button_text_1 || "Explore All Experiences",
          href: getLink(page?.click_link_1?.trim() ?? "", "/experiences"),
        },
        image: page?.featured_image || "",
        // The title is the heading next to the image
        image_alt: "",
      }}
    />
  );
}
