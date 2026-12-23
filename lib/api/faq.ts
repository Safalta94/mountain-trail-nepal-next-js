import { fetchApi } from "./client";
import type { CmsPage } from "./cms-page";
import { API_ENDPOINTS } from "./endpoints";

export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqPage = {
  title: string;
  items: FaqItem[];
};

type FaqCmsPage = Pick<CmsPage, "id" | "title" | "slug" | "content" | "page_title"> & {
  faqs?: { id: number; title: string; content: string }[] | false | null;
};

export async function getFaqPage(): Promise<FaqPage | null> {
  const page = await fetchApi<FaqCmsPage>(API_ENDPOINTS.faqs).catch(() => null);
  const items = (page?.faqs || [])
    .filter((faq) => faq.title)
    .map((faq) => ({ question: faq.title, answer: faq.content }));

  if (!page || items.length === 0) return null;

  return {
    title: page.page_title || page.title,
    items,
  };
}
