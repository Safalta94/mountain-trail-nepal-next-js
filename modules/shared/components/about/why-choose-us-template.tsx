import { WhyChooseUsSection } from "@/components/Aboutpage/why-choose-us/why-choose-us";
import type { HomepageData } from "@/lib/api/homepage";

interface WhyChooseUsTemplateProps {
  homepage: HomepageData;
}

export default function WhyChooseUsTemplate({
  homepage,
}: WhyChooseUsTemplateProps) {
  // "Why travel with us" and the testimonials come from the homepage API
  return (
    <WhyChooseUsSection
      reasons={homepage.why_choose_us_section}
      testimonials={homepage.testimonials_section}
    />
  );
}
