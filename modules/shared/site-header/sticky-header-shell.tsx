"use client";

import { useEffect, useState } from "react";

export function StickyHeaderShell({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      setIsScrolled(window.scrollY > 20);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-scrolled={isScrolled}
      className="group/header site-header sticky top-0 left-0 z-50 w-full border-b-[0.5px] border-transparent transition-[border-color] duration-300 data-[scrolled=true]:border-black/5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-white backdrop-blur-sm transition-colors duration-300 group-data-[scrolled=true]/header:bg-white/80 group-has-[[data-nav]:hover]/header:bg-[#0b3566]/95!"
      />
      {children}
    </header>
  );
}