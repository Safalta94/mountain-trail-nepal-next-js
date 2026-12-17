"use client";

import { useState } from "react";
import { Section, SectionHeading } from "@/components/layouts/section";
import { BlogCard } from "@/components/ui/blog-card";
import { Reveal } from "@/components/ui/reveal";
import type { BlogArticles } from "@/lib/api/blog";

const ALL_FILTER = "all";

const FALLBACK_ARTICLES: BlogArticles = {
  title: "Articles",
  filters: [
    { label: "All Articles", value: ALL_FILTER },
    { label: "Hiking", value: "hiking" },
    { label: "Wellness", value: "wellness" },
    { label: "Yoga", value: "yoga" },
    { label: "Meditation", value: "meditation" },
    { label: "Culture", value: "culture" },
    { label: "Ayurveda", value: "ayurveda" },
  ],
  items: [
    {
      title: "Weekend Wellness Retreats",
      excerpt:
        "Take a refreshing break with short escapes designed around nature, relaxation, and mindful experiences.",
      image: "/images/blogs/hiking.jpg",
      category: "Adventure & Hiking",
      category_slug: "hiking",
      date: "May 15",
      href: "/blog/weekend-wellness-retreats",
    },
    {
      title: "Weekend Wellness Retreats",
      excerpt:
        "Take a refreshing break with short escapes designed around nature, relaxation, and mindful experiences.",
      image: "/images/blogs/meditation.jpg",
      category: "Adventure & Hiking",
      category_slug: "meditation",
      date: "May 15",
      href: "/blog/weekend-wellness-retreats-2",
    },
    {
      title: "Weekend Wellness Retreats",
      excerpt:
        "Take a refreshing break with short escapes designed around nature, relaxation, and mindful experiences.",
      image: "/images/blogs/valley.jpg",
      category: "Adventure & Hiking",
      category_slug: "culture",
      date: "May 15",
      href: "/blog/weekend-wellness-retreats-3",
    },
    {
      title: "Weekend Wellness Retreats",
      excerpt:
        "Take a refreshing break with short escapes designed around nature, relaxation, and mindful experiences.",
      image: "/images/blogs/hiking.jpg",
      category: "Adventure & Hiking",
      category_slug: "hiking",
      date: "May 15",
      href: "/blog/weekend-wellness-retreats-4",
    },
    {
      title: "Weekend Wellness Retreats",
      excerpt:
        "Take a refreshing break with short escapes designed around nature, relaxation, and mindful experiences.",
      image: "/images/blogs/meditation.jpg",
      category: "Adventure & Hiking",
      category_slug: "yoga",
      date: "May 15",
      href: "/blog/weekend-wellness-retreats-5",
    },
    {
      title: "Weekend Wellness Retreats",
      excerpt:
        "Take a refreshing break with short escapes designed around nature, relaxation, and mindful experiences.",
      image: "/images/blogs/valley.jpg",
      category: "Adventure & Hiking",
      category_slug: "wellness",
      date: "May 15",
      href: "/blog/weekend-wellness-retreats-6",
    },
  ],
};

interface BlogArticlesSectionProps {
  articles?: BlogArticles;
}

export function BlogArticlesSection({
  articles = FALLBACK_ARTICLES,
}: BlogArticlesSectionProps) {
  const [activeFilter, setActiveFilter] = useState(ALL_FILTER);

  const visibleItems =
    activeFilter === ALL_FILTER
      ? articles.items
      : articles.items.filter((item) => item.category_slug === activeFilter);

  return (
    <Section id="articles" className="articles__section">
      <div className="articles__head">
        <Reveal>
          <SectionHeading
            as="h2"
            align="left"
            title={articles.title}
            className="mb-0!"
          />
        </Reveal>

        <Reveal>
          <div
            className="articles__filters"
            role="group"
            aria-label="Filter articles by category"
          >
            {articles.filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                className="articles__filter"
                aria-pressed={activeFilter === filter.value}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {visibleItems.length > 0 ? (
        <div className="blog__grid articles__grid">
          {visibleItems.map((item, i) => (
            <Reveal key={item.href} className="h-full" delay={(i % 3) * 150}>
              <BlogCard item={item} />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="articles__empty">No articles in this category yet.</p>
      )}
    </Section>
  );
}
