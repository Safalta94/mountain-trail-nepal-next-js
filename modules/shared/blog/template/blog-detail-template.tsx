import { SingleBlogHero } from "@/components/Single-blog/single-hero-blog";
import { SingleBlogContent } from "@/components/Single-blog/single-blog-content";
import { SingleBlogRelated } from "@/components/Single-blog/single-blog-related";
import type { Blog } from "@/lib/api/single-blog";

interface BlogDetailTemplateProps {
  blog: Blog;
}

export default function BlogDetailTemplate({
  blog,
}: BlogDetailTemplateProps) {
  return (
    <>
      <SingleBlogHero blog={blog} />
      {blog.content && (
        <SingleBlogContent title={blog.title} content={blog.content} />
      )}
      <SingleBlogRelated posts={blog.related_blogs || []} />
    </>
  );
}
