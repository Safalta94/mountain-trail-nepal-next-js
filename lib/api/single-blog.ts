import { cacheLife } from "next/cache";
import { fetchApi, fetchJson } from "./client";
import { API_ENDPOINTS } from "./endpoints";

export type RelatedBlog = {
  id: number;
  title: string;
  slug: string;
  blog_category_name?: string | null;
  excerpt: string;
  featured_image: string | false | null;
  date: string;
};

export type Blog = {
  id: number;
  title: string;
  slug: string;
  blog_category_name: string | null;
  date: string;
  content: string;
  excerpt: string;
  featured_image: string | false | null;
  related_blogs: RelatedBlog[] | false | null;
};

export type BlogImage = { src: string; alt: string; caption?: string };

type BlogContentBlock =
  | { type: "html"; html: string }
  | { type: "images"; images: BlogImage[] }
  | { type: "quote"; html: string };

export type BlogSection = {
  id: string;
  title: string;
  blocks: BlogContentBlock[];
};

type WpBlogTerms = {
  id: number;
  _embedded?: { "wp:term"?: { name: string; taxonomy: string }[][] };
};

// The blog API returns related blogs without a category, so find it by id.
async function addRelatedCategories(posts: RelatedBlog[]) {
  if (!posts.length) return;

  const items = await fetchJson<WpBlogTerms[]>(
    API_ENDPOINTS.blogCategories(posts.map((post) => post.id)),
  ).catch(() => []);

  for (const post of posts) {
    const terms = items.find((item) => item.id === post.id)?._embedded;
    post.blog_category_name ??= terms?.["wp:term"]
      ?.flat()
      .find((term) => term.taxonomy === "blog-category")?.name;
  }
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  "use cache";
  cacheLife("minutes");

  const [post] = await fetchJson<{ id: number }[]>(
    API_ENDPOINTS.blogIdBySlug(slug),
  );

  if (!post) return null;

  const blog = await fetchApi<Blog>(API_ENDPOINTS.blog(post.id));
  await addRelatedCategories(blog.related_blogs || []);

  return blog;
}

async function getBlogSlugList(): Promise<{ id: number; slug: string }[]> {
  "use cache";
  cacheLife("minutes");

  return fetchJson<{ id: number; slug: string }[]>(API_ENDPOINTS.blogSlugs);
}

export async function getAllBlogSlugs(): Promise<string[]> {
  const posts = await getBlogSlugList();
  return posts.map((post) => post.slug);
}

// The homepage and blogs APIs return posts without a slug, so find it by id.
// Without the list, the blog cards link to /blogs instead.
export async function getBlogSlugsById(): Promise<Map<number, string>> {
  const posts = await getBlogSlugList().catch(() => []);
  return new Map(posts.map((post) => [post.id, post.slug]));
}

// Quotes, figures and paragraphs that hold nothing but images.
const SPECIAL_BLOCK =
  /(<blockquote[\s\S]*?<\/blockquote>|<figure[\s\S]*?<\/figure>|<p[^>]*>(?:\s|<br\s*\/?>|<\/?a\b[^>]*>|<img[^>]*>)*<img[^>]*>(?:\s|<br\s*\/?>|<\/?a\b[^>]*>)*<\/p>)/;

function getAttribute(tag: string, name: string) {
  const match = tag.match(new RegExp(`\\s${name}=(["'])([\\s\\S]*?)\\1`));
  return match?.[2].trim() ?? "";
}

function parseBlocks(html: string): BlogContentBlock[] {
  const blocks: BlogContentBlock[] = [];

  // Images that follow each other become one block, shown as a gallery.
  for (const block of html.split(SPECIAL_BLOCK).flatMap(parseBlock)) {
    const previous = blocks.at(-1);

    if (block.type === "images" && previous?.type === "images") {
      previous.images.push(...block.images);
    } else {
      blocks.push(block);
    }
  }

  return blocks;
}

function parseBlock(part: string): BlogContentBlock[] {
  if (part.startsWith("<blockquote")) {
    return [
      {
        type: "quote",
        html: part
          .replace(/<\/?blockquote[^>]*>/g, "")
          .replace(/<\/p>\s*<p[^>]*>/g, "<br />")
          .replace(/<\/?p\b[^>]*>/g, "")
          .trim(),
      },
    ];
  }

  const images = SPECIAL_BLOCK.test(part)
    ? (part.match(/<img[^>]*>/g) ?? [])
    : [];

  if (images.length) {
    const caption = part
      .match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/)?.[1]
      .trim();

    return [
      {
        type: "images",
        images: images.map((image) => ({
          src: getAttribute(image, "src"),
          alt: getAttribute(image, "alt"),
          caption,
        })),
      },
    ];
  }

  const text = part
    .replace(/<\/?div[^>]*>/g, "")
    .replace(/<p[^>]*>(?:\s|&nbsp;)*<\/p>/g, "")
    .trim();

  return text ? [{ type: "html", html: text }] : [];
}

export function getBlogSections(content: string): BlogSection[] {
  const [intro, ...parts] = content.split(/<h2[^>]*>([\s\S]*?)<\/h2>/);
  const sections: BlogSection[] = [];

  const introBlocks = parseBlocks(intro);
  if (introBlocks.length) {
    sections.push({ id: "introduction", title: "", blocks: introBlocks });
  }

  for (let i = 0; i < parts.length; i += 2) {
    sections.push({
      id: `section-${i / 2 + 1}`,
      title: parts[i].replace(/<[^>]*>/g, "").trim(),
      blocks: parseBlocks(parts[i + 1]),
    });
  }

  return sections;
}
