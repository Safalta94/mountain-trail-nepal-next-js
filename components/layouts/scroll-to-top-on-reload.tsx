"use client";

import { useEffect } from "react";

/**
 * Makes a page refresh always start at the top of the page.
 *
 * By default the browser remembers the scroll position and restores it on
 * reload. Combined with `scroll-behavior: smooth` and content that loads in
 * late (images, sliders), that restore can land on the wrong section.
 *
 * - Just before the page unloads, we switch the browser to "manual" scroll
 *   restoration so it does NOT restore the old position on reload.
 * - After the page loads, we scroll to the top and switch back to "auto" so
 *   the browser Back/Forward buttons still remember positions as usual.
 */
export function ScrollToTopOnReload() {
  useEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;

    if (nav?.type === "reload") {
      // "instant" skips the smooth-scroll animation from globals.css
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    history.scrollRestoration = "auto";

    const handleBeforeUnload = () => {
      history.scrollRestoration = "manual";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, []);

  return null;
}
