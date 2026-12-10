import { WhyChooseUsSection } from "@/components/Aboutpage/why-choose-us/why-choose-us";
import type { WhyChooseUsPage } from "@/lib/api/why-choose-us";

interface WhyChooseUsTemplateProps {
  page: WhyChooseUsPage | null;
}

export default function WhyChooseUsTemplate({ page }: WhyChooseUsTemplateProps) {
  return (
    <WhyChooseUsSection
      hero={page?.hero}
      reasons={page?.reasons}
      testimonials={page?.testimonials}
    />
  );
}