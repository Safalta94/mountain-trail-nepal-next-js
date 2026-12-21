import { PageHero } from "@/components/ui/page-hero";
import type { Service, ServiceHero } from "@/lib/api/service";
import { getLink } from "@/lib/utils";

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
    // No photo: CmsImage shows the fallback image
    image: page.featured_image || "",
    // The service name is the heading next to the image
    image_alt: "",
  };

  return <PageHero id="service-hero" hero={hero} />;
}
