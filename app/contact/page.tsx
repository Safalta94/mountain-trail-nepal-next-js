import type { Metadata } from "next";
import { getContactInfo } from "@/lib/api/contact";
import { getFaqPage } from "@/lib/api/faq";
import ContactTemplate from "@/modules/shared/contact/template/contact-template";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Mountain Trail Nepal to plan your wellness trek, yoga retreat or guided journey.",
};

export const instant = false;

export default async function Contact() {
  const [contact, faq] = await Promise.all([getContactInfo(), getFaqPage()]);

  return <ContactTemplate contact={contact} faq={faq} />;
}