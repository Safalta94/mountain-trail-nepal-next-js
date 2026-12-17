import { Section, SectionHeading } from "@/components/layouts/section";
import { BlogCard } from "@/components/ui/blog-card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import type { HomepageBlogs } from "@/lib/api/homepage";
import { getLink } from "@/lib/utils";

interface BlogSectionProps {
  data?: HomepageBlogs;
}

/** "2026-12-17" -> "Dec 17" */
function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function BlogSection({ data }: BlogSectionProps) {
  const posts = data?.posts || [];

  if (!data || !posts.length) return null;

  return (
    <Section id="blogs" className="bg-[#F7F7F8]">
      <Reveal>
        <SectionHeading
          eyebrow={data.mini_title}
          title={data.main_title}
          description={data.short_content}
        />
      </Reveal>

      <div className="blog__grid grid-centered-3">
        {posts.map((post, i) => (
          <Reveal key={post.id} className="h-full" delay={i * 150}>
            <BlogCard
              item={{
                title: post.title,
                excerpt: post.excerpt,
                image: post.featured_image,
                category: post.category,
                date: formatDate(post.date),
                // Static Version: the API has no slug yet.
                // When it does, use: `/blog/${post.slug}`
                href: "/blogs",
              }}
            />
          </Reveal>
        ))}
      </div>

      <div className="blog__cta">
        <Button href={getLink(data.click_link_1, "/blogs")}>
          {data.button_text_1}
        </Button>
      </div>
    </Section>
  );
}
