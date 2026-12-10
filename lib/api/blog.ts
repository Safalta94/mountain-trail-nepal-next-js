import { API_ENDPOINTS } from "./endpoints";
import type { HomepageCta } from "./homepage";

export type BlogHero = {
  title: string[];
  description: string;
  cta: HomepageCta;
  image: string;
  image_alt: string;
};

export type BlogEditorsPick = {
  title: string;
  items: {
    title: string;
    description: string;
    category: string;
    date: string;
    image: string;
    image_alt: string;
    cta_label: string;
    href: string;
  }[];
};

export type BlogArticles = {
  title: string;
  filters: {
    label: string;
    value: string;
  }[];
  items: {
    title: string;
    excerpt: string;
    image: string;
    category: string;
    category_slug: string;
    date: string;
    href: string;
  }[];
};

export type BlogPage = {
  hero?: BlogHero;
  editors_pick?: BlogEditorsPick;
  articles?: BlogArticles;
};

const USE_MOCK_DATA = true;

export async function getBlogPageData(): Promise<BlogPage | null> {
  if (USE_MOCK_DATA) return null;

  try {
    const response = await fetch(API_ENDPOINTS.blog, { cache: "no-store" });

    if (!response.ok) return null;

    const payload = (await response.json()) as {
      success: boolean;
      data: BlogPage;
    };

    return payload.success ? payload.data : null;
  } catch {
    return null;
  }
}