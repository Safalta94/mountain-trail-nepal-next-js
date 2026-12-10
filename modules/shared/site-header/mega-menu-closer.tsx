"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function MegaMenuCloser() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.setAttribute("data-menu-closed", "");
    (document.activeElement as HTMLElement | null)?.blur();
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest(".nav-dropdown a")) {
        root.setAttribute("data-menu-closed", "");
        (document.activeElement as HTMLElement | null)?.blur();
      }
    };

    const onMove = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest(".nav-item")) {
        root.removeAttribute("data-menu-closed");
      }
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointermove", onMove);
      root.removeAttribute("data-menu-closed");
    };
  }, []);

  return null;
}