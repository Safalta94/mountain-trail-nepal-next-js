import { ContactHeroSection } from "@/components/Contactpage/contact-hero";
import { ContactLocationSection } from "@/components/Contactpage/contact-location";
import { FaqHeroSection } from "@/components/Faq/faq-hero";
import type { ContactInfo } from "@/lib/api/contact";
import type { FaqPage } from "@/lib/api/faq";

interface ContactTemplateProps {
  contact: ContactInfo | null;
  faq: FaqPage | null;
}

export default function ContactTemplate({ contact, faq }: ContactTemplateProps) {
  return (
    <>
      <ContactHeroSection contact={contact} />
      <ContactLocationSection data={contact?.location_section} />
      <FaqHeroSection faq={faq} variant="contact" />
    </>
  );
}
