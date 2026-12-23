import { BlogCard } from "@/components/ui/blog-card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import type { RelatedBlog } from "@/lib/api/single-blog";
import { formatDate } from "@/lib/utils";

// Static codes
const RELATED_TITLE = "Keep reading";
const RELATED_CTA = { label: "Explore all Blogs", href: "/blogs" };

interface SingleBlogRelatedProps {
  posts: RelatedBlog[];
}

export function SingleBlogRelated({ posts }: SingleBlogRelatedProps) {
  if (!posts.length) return null;

  return (
    <section id="related-posts" className="blog-related__section">
      <div className="container">
        <Reveal className="blog-related__head">
          <h2 className="blog-related__title">{RELATED_TITLE}</h2>

          <Button href={RELATED_CTA.href} variant="primary">
            {RELATED_CTA.label}
          </Button>
        </Reveal>

        <div className="blog__grid blog-related__grid">
          {posts.map((post, i) => (
            <Reveal key={post.id} className="h-full" delay={(i % 3) * 150}>
              <BlogCard
                item={{
                  title: post.title,
                  excerpt: post.excerpt,
                  image: post.featured_image || false,
                  category: post.blog_category_name ?? "",
                  date: formatDate(post.date),
                  href: `/${post.slug}`,
                }}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
