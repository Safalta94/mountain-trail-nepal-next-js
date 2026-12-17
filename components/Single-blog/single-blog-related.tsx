import { BlogCard } from "@/components/ui/blog-card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import type { BlogRelated } from "@/lib/api/single-blog";

interface SingleBlogRelatedProps {
  related: BlogRelated;
}

export function SingleBlogRelated({ related }: SingleBlogRelatedProps) {
  if (!related.items.length) return null;

  return (
    <section id="related-posts" className="blog-related__section">
      <div className="container">
        <Reveal className="blog-related__head">
          <h2 className="blog-related__title">{related.title}</h2>

          <Button href={related.cta.href} variant="primary">
            {related.cta.label}
          </Button>
        </Reveal>

        <div className="blog__grid blog-related__grid">
          {related.items.map((item, i) => (
            <Reveal key={item.href} className="h-full" delay={(i % 3) * 150}>
              <BlogCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
