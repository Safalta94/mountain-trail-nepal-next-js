"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/layouts/section";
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
      ) : (
        <p className="articles__empty">No articles in this category yet.</p>
      )}
    </Section>
  );
}