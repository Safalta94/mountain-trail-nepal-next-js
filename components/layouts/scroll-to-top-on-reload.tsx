"use client";

import { useEffect } from "react";

export function ScrollToTopOnReload() {
  useEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;

    if (nav?.type === "reload") {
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
