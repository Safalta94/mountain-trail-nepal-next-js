import { ContactHeroSection } from "@/components/Contactpage/contact-hero";
import { ContactLocationSection } from "@/components/Contactpage/contact-location";
import { FaqHeroSection } from "@/components/Faq/faq-hero";
import type { ContactPage } from "@/lib/api/contact";

interface ContactTemplateProps {
  contact: ContactPage | null;
}

export default function ContactTemplate({ contact }: ContactTemplateProps) {
  return (
    <>
      <ContactHeroSection hero={contact?.hero} />
      <ContactLocationSection map={contact?.map} />
      <FaqHeroSection faq={contact?.faq} variant="contact" />
    </>
  );
}