"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Fancybox as FancyboxLib } from "@fancyapps/ui/dist/fancybox/";
import "@fancyapps/ui/dist/fancybox/fancybox.css";

interface FancyboxProps {
  children: ReactNode;
  className?: string;
}

export function Fancybox({ children, className }: FancyboxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    FancyboxLib.bind(container, "[data-fancybox]", {});

    return () => {
      FancyboxLib.unbind(container);
      FancyboxLib.close();
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}