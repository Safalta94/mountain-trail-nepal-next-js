import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import type { BlogRelated } from "@/lib/api/single-blog";

function ArrowRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M2 8h12m0 0L9 3m5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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
              <article className="blog__card">
                <Link href={item.href}>
                  <div className="blog__media">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 437px, (min-width: 768px) 50vw, 100vw"
                    />
                  </div>

                  <div className="blog__body">
                    <div className="blog__text">
                      <div className="blog__meta">
                        <p className="blog__category">{item.category}</p>
                        <p className="blog__date">{item.date}</p>
                      </div>

                      <div className="blog__content">
                        <h3>{item.title}</h3>
                        <p className="blog__excerpt">{item.excerpt}</p>
                      </div>
                    </div>

                    <span className="blog__link">
                      <span>Read more</span>
                      <ArrowRight />
                    </span>
                  </div>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}