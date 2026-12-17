import Image from "next/image";
import Link from "next/link";

export interface BlogCardItem {
  title: string;
  excerpt: string;
  image: string | false;
  category: string;
  date: string;
  href: string;
}

export function BlogCard({ item }: { item: BlogCardItem }) {
  return (
    <article className="blog__card">
      <Link href={item.href}>
        <div className="blog__media">
          {item.image && (
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(min-width: 1024px) 437px, (min-width: 768px) 50vw, 100vw"
            />
          )}
        </div>

        <div className="blog__body">
          <div className="blog__text">
            <div className="blog__meta">
              <p
                className="blog__category"
                dangerouslySetInnerHTML={{ __html: item.category }}
              />
              <p className="blog__date">{item.date}</p>
            </div>

            <div className="blog__content">
              <h3 dangerouslySetInnerHTML={{ __html: item.title }} />
              <p
                className="blog__excerpt"
                dangerouslySetInnerHTML={{ __html: item.excerpt }}
              />
            </div>
          </div>

          <span className="blog__link">
            <span>Read more</span>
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
          </span>
        </div>
      </Link>
    </article>
  );
}
