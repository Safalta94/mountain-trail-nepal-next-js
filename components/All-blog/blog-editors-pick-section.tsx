import { CmsImage } from "@/components/ui/cms-image";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { BlogPost } from "@/lib/api/homepage";
import { formatDate, getBlogHref } from "@/lib/utils";

function ArrowRight() {
  return (
    <svg
      width={12}
      height={12}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 6h10M6.5 1.5 11 6l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface BlogEditorsPickSectionProps {
  posts: BlogPost[];
}

export function BlogEditorsPickSection({ posts }: BlogEditorsPickSectionProps) {
  if (!posts.length) return null;

  return (
    <Section id="editors-pick" className="editors-pick__section">
      <Reveal>
        <SectionHeading
          as="h2"
          align="left"
          title="Editor’s pick"
          className="mb-0!"
        />
      </Reveal>

      <div className="editors-pick__grid">
        {posts.map((post, i) => (
          <Reveal
            as="article"
            key={post.id}
            className="editors-pick__card"
            delay={(i % 2) * 150}
          >
            <Link
              href={getBlogHref(post.slug)}
              className="editors-pick__media"
              tabIndex={-1}
              aria-hidden="true"
            >
              <CmsImage
                src={post.featured_image}
                alt={post.title}
                fill
                sizes="(min-width: 1280px) 333px, (min-width: 640px) 50vw, 100vw"
              />
            </Link>

            <div className="editors-pick__body">
              <div className="editors-pick__text">
                <div className="blog__meta">
                  <p
                    className="blog__category"
                    dangerouslySetInnerHTML={{ __html: post.category }}
                  />
                  <p className="blog__date">{formatDate(post.date)}</p>
                </div>

                <h3 className="editors-pick__title">
                  <Link
                    href={getBlogHref(post.slug)}
                    dangerouslySetInnerHTML={{ __html: post.title }}
                  />
                </h3>

                <p
                  className="blog__excerpt"
                  dangerouslySetInnerHTML={{ __html: post.excerpt }}
                />
              </div>

              <div className="testimonials__divider" aria-hidden="true" />

              <div className="editors-pick__link">
                <Link href={getBlogHref(post.slug)}>
                  <span>Read more</span>
                  <ArrowRight />
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
