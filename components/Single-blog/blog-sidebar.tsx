"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface BlogSidebarProps {
  toc: { id: string; label: string }[];
  readTime: string;
  title: string;
}

const SHARE_BUTTONS = [
  {
    id: "linkedin",
    label: "Share on LinkedIn",
    icon: "/images/single-blog/linkedin.svg",
    width: 19,
    height: 19,
  },
  {
    id: "facebook",
    label: "Share on Facebook",
    icon: "/images/single-blog/facebook.svg",
    width: 11.11,
    height: 19,
  },
  {
    id: "x",
    label: "Share on X",
    icon: "/images/single-blog/x.svg",
    width: 19,
    height: 19,
  },
] as const;

type Network = (typeof SHARE_BUTTONS)[number]["id"];

function getPageUrl() {
  return window.location.href.split("#")[0];
}

export function BlogSidebar({ toc, readTime, title }: BlogSidebarProps) {
  const [active, setActive] = useState(toc[0]?.id ?? "");
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Highlight the section currently in view
  useEffect(() => {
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
      await navigator.clipboard.writeText(getPageUrl());
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: fail silently */
    }
  }

  function share(network: Network) {
    const url = encodeURIComponent(getPageUrl());
    const text = encodeURIComponent(title);

    const links: Record<Network, string> = {
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      x: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
    };

    window.open(links[network], "_blank", "noopener,noreferrer");
  }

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
              alt=""
              aria-hidden="true"
              width={19}
              height={19}
            />
          </button>

          {SHARE_BUTTONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => share(s.id)}
              className="blog-share__btn"
              aria-label={s.label}
            >
              <Image
                src={s.icon}
                alt=""
                aria-hidden="true"
                width={s.width}
                height={s.height}
              />
            </button>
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