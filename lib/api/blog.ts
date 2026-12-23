import { fetchApi } from "./client";
import type { CmsPage } from "./cms-page";
import { API_ENDPOINTS } from "./endpoints";
import type { BlogPost } from "./homepage";
import { getBlogSlugsById } from "./single-blog";

export type BlogCategory = {
  category_id: number;
  category_name: string;
  slug: string;
  blogs: BlogPost[];
};

export type BlogsPage = CmsPage & {
  editor_pick_blogs?: BlogPost[] | false;
  "all-blogs"?: BlogPost[] | false;
  "blogs-category"?: BlogCategory[] | false;
};

export async function getBlogsPage(): Promise<BlogsPage | null> {
  const [page, slugs] = await Promise.all([
    fetchApi<BlogsPage>(API_ENDPOINTS.blogs).catch(() => null),
    getBlogSlugsById(),
  ]);

  if (!page) return null;

  const posts = [
    ...(page.editor_pick_blogs || []),
    ...(page["all-blogs"] || []),
    ...(page["blogs-category"] || []).flatMap(
      (category) => category.blogs || [],
    ),
  ];

  for (const post of posts) {
    post.slug ??= slugs.get(post.id);
  }

  return page;
}
