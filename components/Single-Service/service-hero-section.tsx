import { PageHero } from "@/components/ui/page-hero";
import type { Service, ServiceHero } from "@/lib/api/service";
import { decodeHtml, getLink } from "@/lib/utils";

interface ServiceHeroSectionProps {
  data: Pick<Service, "page" | "service">;
}

export function ServiceHeroSection({ data }: ServiceHeroSectionProps) {
  const { page, service } = data;
  const hero: ServiceHero = {
    title: service.name,
    // The hero text is the page content in the CMS (empty until it is filled in)
    description: page.content.replace(/<\/?p>/g, "").trim() || undefined,
    cta: {
      label: page.button_text || "Explore All Experiences",
      href: getLink(page["Click Link"]?.trim() ?? "", "#trips"),
    },
    // Static Version: image fallback when the CMS has no photo
    image: page.featured_image || "/images/services/yoga-hero.jpg",
    image_alt: decodeHtml(service.name),
  };

  return <PageHero id="service-hero" hero={hero} />;
}
