import type { Metadata } from "next";
import { getContactPage } from "@/lib/api/contact";
import ContactTemplate from "@/modules/shared/contact/template/contact-template";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Mountain Trail Nepal to plan your wellness trek, yoga retreat or guided journey.",
};

export default async function Contact() {
  const contact = await getContactPage();

  return <ContactTemplate contact={contact} />;
}