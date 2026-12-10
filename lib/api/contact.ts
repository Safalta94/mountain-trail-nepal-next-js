import { API_ENDPOINTS } from "./endpoints";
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

export type FaqItem = {
  question: string;
  answer: string;
};

export type ContactPage = {
  hero?: ContactHero;
  map?: ContactMap;
  faq?: FaqPage;
};

const USE_MOCK_DATA = true;

export async function getContactPage(): Promise<ContactPage | null> {
  if (USE_MOCK_DATA) return null;

  try {
    const response = await fetch(API_ENDPOINTS.contact, { cache: "no-store" });

    if (!response.ok) return null;

    const payload = (await response.json()) as {
      success: boolean;
      data: ContactPage;
    };

    return payload.success ? payload.data : null;
  } catch {
    return null;
  }
}