import Image from "next/image";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import type { HomepageBlogs } from "@/lib/api/homepage";

const FALLBACK_BLOGS: HomepageBlogs = {
  eyebrow: "The Mountain Trail Journal",
  title: ["Inspiration for a", "more meaningful journey"],
  description:
    "Discover travel guides, wellness insights, local stories, and practical tips to help you experience Nepal in a different way.",
  cta: { label: "Explore all Blogs", href: "/blogs" },
    items: [
    {
      title: "Weekend Wellness Retreats",
      excerpt:
        "Take a refreshing break with short escapes designed around nature, relaxation, and mindful experiences.",
      image: "/images/blogs/hiking.jpg",
      category: "Adventure & Hiking",
      date: "May 15",
      href: "/blogs/weekend-wellness-retreats",
    },
    {
      title: "Weekend Wellness Retreats",
      excerpt:
        "Take a refreshing break with short escapes designed around nature, relaxation, and mindful experiences.",
      image: "/images/blogs/meditation.jpg",
      category: "Adventure & Hiking",
      date: "May 15",
      href: "/blogs/weekend-wellness-retreats-2",
    },
    {
      title: "Weekend Wellness Retreats",
      excerpt:
        "Take a refreshing break with short escapes designed around nature, relaxation, and mindful experiences.",
      image: "/images/blogs/valley.jpg",
      category: "Adventure & Hiking",
      date: "May 15",
      href: "/blogs/weekend-wellness-retreats-3",
    },
  ],
};

interface BlogSectionProps {
  blogs?: HomepageBlogs;
}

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

export function BlogSection({ blogs = FALLBACK_BLOGS }: BlogSectionProps) {
  return (
    <Section id="blogs" className="bg-[#F7F7F8]">
      <Reveal>
        <SectionHeading
          eyebrow={blogs.eyebrow}
          title={blogs.title}
          description={blogs.description}
        />
      </Reveal>

      <div className="blog__grid">
        {blogs.items.map((item, i) => (
          <Reveal key={item.href} className="h-full" delay={i * 150}>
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

            <div className="blog__cta">
        <Button href={blogs.cta.href}>{blogs.cta.label}</Button>
      </div>
    </Section>
  );
}