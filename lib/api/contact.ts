import { fetchApi } from "./client";
import { API_ENDPOINTS } from "./endpoints";

export type ContactFormField = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "date" | "select" | "textarea";
  placeholder?: string;
  required?: boolean;
  half?: boolean;
  options?: { label: string; value: string }[];
};

export type ContactFormContent = {
  title: string;
  fields: ContactFormField[];
  submit_label: string;
  note: string;
  success_message: string;
};

export type ContactLocation = {
  location_title: string;
  short_content: string;
  map: string;
};

export type ContactInfo = {
  main_title: string;
  address: string;
  phone_1: string;
  email: string;
  location_section?: ContactLocation;
  social?: {
    facebook: string;
    instagram: string;
    youtube: string;
    x_twiiter: string;
  };
};

export async function getContactInfo(): Promise<ContactInfo | null> {
  return fetchApi<ContactInfo>(API_ENDPOINTS.contactUs).catch(() => null);
}
