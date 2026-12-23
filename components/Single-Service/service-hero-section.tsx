import { PageHero } from "@/components/ui/page-hero";
import type { Service, ServiceHero } from "@/lib/api/service";
import { getLink, stripParagraphs } from "@/lib/utils";

interface ServiceHeroSectionProps {
  data: Pick<Service, "page" | "service">;
}

export function ServiceHeroSection({ data }: ServiceHeroSectionProps) {
  const { page, service } = data;
  const hero: ServiceHero = {
    title: service.name,
    description: stripParagraphs(page.content) || undefined,
    cta: {
      label: page.button_text || "Explore All Experiences",
      href: getLink(page["Click Link"]?.trim() ?? "", "#trips"),
    },
    image: page.featured_image || "",
    image_alt: "",
  };

  return <PageHero id="service-hero" hero={hero} />;
}
