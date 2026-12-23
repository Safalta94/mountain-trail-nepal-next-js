import type { Metadata } from "next";
import { getBlogsPage } from "@/lib/api/blog";
import BlogsTemplate from "@/modules/shared/blog/template/blogs-template";

export const metadata: Metadata = {
  title: "Blog | Stories, ideas & inspiration",
  description:
    "Travel guides, wellness tips, local stories and inspiring experiences to help you discover a more meaningful side of Nepal.",
};

export const instant = false;

export default async function BlogPage() {
  const page = await getBlogsPage();

  return <BlogsTemplate page={page} />;
}
