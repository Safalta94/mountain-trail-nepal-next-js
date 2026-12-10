"use client";

import { useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
}

function groupCharsByLine(words: HTMLElement[]): HTMLElement[][] {
  const lines: HTMLElement[][] = [];
  let lastTop = -Infinity;

  words.forEach((word) => {
    const top = word.offsetTop;
    if (!lines.length || Math.abs(top - lastTop) > 5) {
      lines.push([]);
      lastTop = top;
    }
    lines[lines.length - 1].push(
      ...Array.from(word.querySelectorAll<HTMLElement>(".char"))
    );
  });

  return lines;
}

export function LettersSlideUp({
  as: Tag = "h2",
  children,
  className,
  delay = 0,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let split: SplitType | null = null;
    let tl: gsap.core.Timeline | null = null;
    let played = false;
    let disposed = false;
    let lastWidth = el.offsetWidth;
    let resizeTimer: ReturnType<typeof setTimeout>;

    const teardown = () => {
      tl?.scrollTrigger?.kill();
      tl?.kill();
      tl = null;
      split?.revert();
      split = null;
    };

    const build = () => {
      teardown();
      split = new SplitType(el, { types: "words,chars", tagName: "span" });
      gsap.set(el, { autoAlpha: 1 });

      if (played || reduceMotion) return;

      const allChars = split.chars ?? [];
      const lines = groupCharsByLine(split.words ?? []);

      tl = gsap.timeline({
        delay,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
        onComplete: () => {
          played = true;
          gsap.set(allChars, { clearProps: "transform,opacity,willChange" });
        },
      });

      lines.forEach((chars, i) => {
        tl!.fromTo(
          chars,
          { yPercent: 105, rotateZ: 6, opacity: 0, transformOrigin: "0% 100%" },
          {
            yPercent: 0,
            rotateZ: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            force3D: true,
            stagger: {
              amount: Math.min(0.55, chars.length * 0.022),
              ease: "power2.out",
            },
          },
          i * 0.12
        );
      });
    };

    document.fonts.ready.then(() => {
      if (!disposed) build();
    });

    const ro = new ResizeObserver(() => {
      const w = el.offsetWidth;
      if (w === lastWidth) return;
      lastWidth = w;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!disposed && split) build();
      }, 200);
    });
    ro.observe(el);

    return () => {
      disposed = true;
      clearTimeout(resizeTimer);
      ro.disconnect();
      teardown();
    };
  }, [delay]);

  return (
    <Tag ref={ref} className={`letters-slide-up ${className ?? ""}`}>
      {children}
    </Tag>
  );
}