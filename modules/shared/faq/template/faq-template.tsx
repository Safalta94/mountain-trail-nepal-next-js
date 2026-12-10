import { FaqHeroSection } from "@/components/Faq/faq-hero";
import type { FaqPage } from "@/lib/api/faq";

interface FaqTemplateProps {
  faq: FaqPage | null;
}

export default function FaqTemplate({ faq }: FaqTemplateProps) {
  return <FaqHeroSection faq={faq ?? undefined} />;
}