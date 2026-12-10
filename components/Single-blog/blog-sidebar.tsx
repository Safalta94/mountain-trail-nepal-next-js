"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface BlogSidebarProps {
  toc: { id: string; label: string }[];
  readTime: string;
  title: string;
}

export function BlogSidebar({ toc, readTime, title }: BlogSidebarProps) {
  const [active, setActive] = useState(toc[0]?.id ?? "");
  const [shareUrl, setShareUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Share URL (client only) + highlight the section currently in view
  useEffect(() => {
    setShareUrl(window.location.href.split("#")[0]);

    const headings = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (!headings.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-120px 0px -65% 0px" },
    );

    headings.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [toc]);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl || window.location.href);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: fail silently */
    }
  }

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    {
      label: "Share on LinkedIn",
      icon: "/images/single-blog/linkedin.svg",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      label: "Share on Facebook",
      icon: "/images/single-blog/facebook.svg",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      label: "Share on X",
      icon: "/images/single-blog/x.svg",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    },
  ];

  return (
    <aside className="blog-content__sidebar">
      <nav className="blog-toc" aria-label="In this article">
        <h2 className="blog-toc__title">In this article</h2>

        <ul className="blog-toc__list">
          {toc.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="blog-toc__link"
                data-active={active === item.id}
                aria-current={active === item.id ? "location" : undefined}
                onClick={() => setActive(item.id)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="blog-share">
        <div className="blog-share__icons">
          <button
            type="button"
            onClick={copyLink}
            className="blog-share__btn"
            aria-label="Copy link"
          >
            <Image
              src="/images/single-blog/link.svg"
              alt="Link icon"
              aria-hidden="true"
              width={19}
              height={19}
            />
          </button>

          {shareLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="blog-share__btn"
              aria-label={s.label}
            >
              <Image
                src={s.icon}
                alt={`${s.label} icon`}
                aria-hidden="true"
                width={19}
                height={19}
              />
            </a>
          ))}
        </div>

        <p className="blog-share__time">Read time: {readTime}</p>
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? "Link copied" : ""}
        </span>
      </div>
    </aside>
  );
}