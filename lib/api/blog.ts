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

// Not in the CMS yet: the page shows its sample content until this returns data.
export async function getBlogPageData(): Promise<BlogPage | null> {
  return null;
}
