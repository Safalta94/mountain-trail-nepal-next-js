import type { FaqPage } from "./faq";

export type ContactDetail = {
  type: "email" | "phone" | "location";
  label: string;
  value: string;
  href?: string;
};

export type ContactFormField = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "date" | "select" | "textarea";
  placeholder?: string;
  required?: boolean;
  half?: boolean;
  options?: { label: string; value: string }[];
};

export type ContactHero = {
  eyebrow: string;
  title: string[];
  details: ContactDetail[];
  form: {
    title: string;
    fields: ContactFormField[];
    submit_label: string;
    note: string;
    success_message: string;
  };
};

export type ContactMap = {
  eyebrow: string;
  title: string;
  description: string;
  embed_url: string;
  map_title: string;
};

export type ContactPage = {
  hero?: ContactHero;
  map?: ContactMap;
  faq?: FaqPage;
};

// Not in the CMS yet: the page shows its sample content until this returns data.
export async function getContactPage(): Promise<ContactPage | null> {
  return null;
}
