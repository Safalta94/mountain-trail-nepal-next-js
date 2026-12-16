"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

interface ChatLinksProps {
  whatsappHref?: string | null;
  viberHref?: string | null;
}

const ICON = "size-10 lg:size-[47px]";

const CUTOUT =
  "[mask-image:radial-gradient(circle_at_var(--cut-x,calc(150%_-_9px))_var(--cut-y,50%),transparent_20px,black_20.5px)] lg:[mask-image:radial-gradient(circle_at_var(--cut-x,calc(150%_-_9px))_var(--cut-y,50%),transparent_23.5px,black_24px)]";
const STIFFNESS = 220;
const DAMPING = 2 * Math.sqrt(STIFFNESS); // critical damping: fast, no wobble
const PULL_PX = 8;
const DELAY_MS = 90;
const ZONE_PX = 34;
const RETURN_POS = 0.985; // return starts when this close to the swapped spot...
const RETURN_VEL = 0.35; // ...and nearly at rest, so there's no jerk

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

export default function ChatLinks({ whatsappHref, viberHref }: ChatLinksProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const waRef = useRef<HTMLAnchorElement>(null);
  const vbRef = useRef<HTMLAnchorElement>(null);

  const hasBoth = Boolean(whatsappHref && viberHref);

  useEffect(() => {
    const wrap = wrapRef.current;
    const a = waRef.current;
    const b = vbRef.current;
    if (!hasBoth || !wrap || !a || !b) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let x = 0;
    let v = 0;
    let target = 0;
    let raf = 0;
    let last = 0;
    let inside = false;
    let playing = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const gap = () => b.offsetLeft - a.offsetLeft;

    const resetCutout = () => {
      a.style.removeProperty("--cut-x");
      a.style.removeProperty("--cut-y");
    };

    const draw = () => {
      const g = gap();
      const lift = Math.sin(Math.PI * clamp01(x));
      const scale = 1 - 0.06 * lift;
      a.style.transform = `translate(${g * x}px, ${-5 * lift}px) scale(${scale})`;
      b.style.transform = `translate(${-g * x}px, ${5 * lift}px) scale(${scale})`;

      // at rest (or in the hidden header), use the CSS default
      if (!g || x === 0) {
        resetCutout();
        return;
      }
      // Viber's centre relative to WhatsApp's centre
      a.style.setProperty("--cut-x", `calc(50% + ${(g * (1 - 2 * x)) / scale}px)`);
      a.style.setProperty("--cut-y", `calc(50% + ${(10 * lift) / scale}px)`);
    };

    const step = (ts: number) => {
      // fixed sub-steps keep the spring stable even if a frame is slow
      let dt = Math.min((ts - last) / 1000, 0.05);
      last = ts;
      while (dt > 0) {
        const h = Math.min(dt, 1 / 240);
        v += (STIFFNESS * (target - x) - DAMPING * v) * h;
        x += v * h;
        dt -= h;
      }

      // swap is nearly done and nearly at rest → flow straight into the return
      if (playing && target === 1 && x >= RETURN_POS && Math.abs(v) < RETURN_VEL) {
        playing = false;
        target = 0;
      }

      const settled = Math.abs(v) < 0.0005 && Math.abs(target - x) < 0.0005;
      if (settled) {
        x = target;
        v = 0;
      }
      draw();
      raf = settled ? 0 : requestAnimationFrame(step);
    };

    const go = (n: number) => {
      target = n;
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(step);
    };

    const leave = () => {
      inside = false;
      playing = false;
      clearTimeout(timer);
      go(0);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = wrap.getBoundingClientRect();
      if (!r.width || !r.height) return;

      const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
      const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      const dist = Math.hypot(dx, dy);

      if (dist === 0) {
        if (!inside) {
          inside = true;
          clearTimeout(timer);
          timer = setTimeout(() => {
            playing = true;
            go(1);
          }, DELAY_MS);
        }
        return;
      }

      if (inside) {
        inside = false;
        playing = false;
        clearTimeout(timer);
      }
      if (dist > ZONE_PX && target === 0) return;

      go(-(PULL_PX / gap()) * clamp01(1 - dist / ZONE_PX));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", leave);
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      a.style.transform = "";
      b.style.transform = "";
      resetCutout();
    };
  }, [hasBoth]);

  return (
    <div ref={wrapRef} className="flex items-center">
      {whatsappHref && (
        <a
          ref={waRef}
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className={`shrink-0 ${viberHref ? CUTOUT : ""}`}
        >
          <Image src="/images/whatsapp.svg" alt="whatsapp-icon" width={47} height={47} className={ICON} />
        </a>
      )}

      {viberHref && (
        <a ref={vbRef} href={viberHref} aria-label="Chat on Viber" className="-ml-[9px] shrink-0">
        <Image
          src="/images/viber.svg"
          alt="viber-icon"
          width={47}
          height={47}
          className={`${ICON} [clip-path:circle(42%)]`}
        />       
        </a>
      )}
    </div>
  );
}