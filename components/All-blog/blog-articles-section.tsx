"use client";

import { useState } from "react";
import { Section, SectionHeading } from "@/components/layouts/section";
import { BlogCard } from "@/components/ui/blog-card";
import { Reveal } from "@/components/ui/reveal";
import type { BlogCategory } from "@/lib/api/blog";
import type { BlogPost } from "@/lib/api/homepage";
import { formatDate, getBlogHref } from "@/lib/utils";

const ALL_FILTER = "all";

interface BlogArticlesSectionProps {
  posts: BlogPost[];
  categories: BlogCategory[];
}

export function BlogArticlesSection({
  posts,
  categories,
}: BlogArticlesSectionProps) {
  const [activeFilter, setActiveFilter] = useState(ALL_FILTER);

  if (!posts.length) return null;

  const visiblePosts =
    activeFilter === ALL_FILTER
      ? posts
      : (categories.find((category) => category.slug === activeFilter)
          ?.blogs ?? []);

  return (
    <Section id="articles" className="articles__section">
      <div className="articles__head">
        <Reveal>
          <SectionHeading
            as="h2"
            align="left"
            title="Articles"
            className="mb-0!"
          />
        </Reveal>

        <Reveal>
          <div
            className="articles__filters"
            role="group"
            aria-label="Filter articles by category"
          >
            <button
              type="button"
              className="articles__filter"
              aria-pressed={activeFilter === ALL_FILTER}
              onClick={() => setActiveFilter(ALL_FILTER)}
            >
              All Articles
            </button>

            {categories.map((category) => (
              <button
                key={category.category_id}
                type="button"
                className="articles__filter"
                aria-pressed={activeFilter === category.slug}
                onClick={() => setActiveFilter(category.slug)}
                dangerouslySetInnerHTML={{ __html: category.category_name }}
              />
            ))}
          </div>
        </Reveal>
      </div>

      {visiblePosts.length > 0 ? (
        <div className="blog__grid articles__grid">
          {visiblePosts.map((post, i) => (
            <Reveal key={post.id} className="h-full" delay={(i % 3) * 150}>
              <BlogCard
                item={{
                  title: post.title,
                  excerpt: post.excerpt,
                  image: post.featured_image,
                  category: post.category,
                  date: formatDate(post.date),
                  href: getBlogHref(post.slug),
                }}
              />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="articles__empty">No articles in this category yet.</p>
      )}
    </Section>
  );
}
