import type { Metadata } from "next";
import { BlogHeroSection } from "@/components/All-blog/blog-hero-section";
import { BlogEditorsPickSection } from "@/components/All-blog/blog-editors-pick-section";
import { BlogArticlesSection } from "@/components/All-blog/blog-articles-section";
import { getBlogPageData } from "@/lib/api/blog";

export const metadata: Metadata = {
  title: "Blog | Stories, ideas & inspiration",
  description:
    "Travel guides, wellness tips, local stories and inspiring experiences to help you discover a more meaningful side of Nepal.",
};

export default async function BlogPage() {
  const blog = await getBlogPageData();

  return (
    <>
      <BlogHeroSection hero={blog?.hero} />
      <BlogEditorsPickSection editorsPick={blog?.editors_pick} />
      <BlogArticlesSection articles={blog?.articles} />
    </>
  );
}