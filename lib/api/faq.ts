import { API_ENDPOINTS } from "./endpoints";

export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqPage = {
  title: string;
  items: FaqItem[];
};

const USE_MOCK_DATA = true;

export async function getFaqPage(): Promise<FaqPage | null> {
  if (USE_MOCK_DATA) return null;

  try {
    const response = await fetch(API_ENDPOINTS.faq, { cache: "no-store" });

    if (!response.ok) return null;

    const payload = (await response.json()) as {
      success: boolean;
      data: FaqPage;
    };

    return payload.success ? payload.data : null;
  } catch {
    return null;
  }
}