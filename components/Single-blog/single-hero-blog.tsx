import Image from "next/image";
import { CmsImage } from "@/components/ui/cms-image";
import Link from "next/link";
import { CornerDownLeft } from "lucide-react";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { Blog } from "@/lib/api/single-blog";
import { decodeHtml, formatDate } from "@/lib/utils";

interface SingleBlogHeroProps {
  blog: Blog;
}

export function SingleBlogHero({ blog }: SingleBlogHeroProps) {
  return (
    <Section
      id="single-blog-hero"
      className="single-blog-hero__section"
    >
      <div className="service-hero__pattern">
        <Image
          src="/images/services/hero-pattern.svg"
          alt="Decorative pattern"
          aria-hidden="true"
          width={342}
          height={342}
        />
      </div>

      <div className="single-blog-hero__inner">
        <div className="single-blog-hero__text">
          <Link href="/blogs" className="single-blog-hero__back">
            <CornerDownLeft aria-hidden="true" size={16} strokeWidth={1.6} />
            Back
          </Link>

          <div className="single-blog-hero__meta">
            {blog.blog_category_name && (
              <span
                className="single-blog-hero__category"
                dangerouslySetInnerHTML={{ __html: blog.blog_category_name }}
              />
            )}
            <span className="single-blog-hero__date">
              {formatDate(blog.date)}
            </span>
          </div>

          <SectionHeading
            as="h1"
            align="left"
            title={blog.title}
            description={blog.excerpt}
            className="max-w-[600px] mb-0!"
            descriptionClassName="mt-8!"
          />
        </div>

        <Reveal className="single-blog-hero__image" delay={150}>
          <CmsImage
            src={blog.featured_image}
            alt={decodeHtml(blog.title)}
            fill
            priority
            sizes="(min-width: 1024px) 523px, 100vw"
          />
        </Reveal>
      </div>
    </Section>
  );
}
