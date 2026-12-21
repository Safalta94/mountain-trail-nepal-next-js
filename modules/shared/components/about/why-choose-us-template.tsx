import { TestimonialsSection } from "@/components/Homepage/testimonials-section";
import { WhyTravelSection } from "@/components/Homepage/why-travel-section";
import { CmsPageHero } from "@/components/ui/cms-page-hero";
import type { CmsPage } from "@/lib/api/cms-page";
import type { HomepageData } from "@/lib/api/homepage";

interface WhyChooseUsTemplateProps {
  page: CmsPage | null;
  homepage: HomepageData;
}

export default function WhyChooseUsTemplate({
  page,
  homepage,
}: WhyChooseUsTemplateProps) {
  // The hero comes from the "Why Choose Us" page API;
  // "Why travel with us" and the testimonials come from the homepage API
  return (
    <>
      <CmsPageHero id="why-choose-us-hero" page={page} />
      <WhyTravelSection data={homepage.why_choose_us_section} />
      <TestimonialsSection data={homepage.testimonials_section} />
    </>
  );
}
