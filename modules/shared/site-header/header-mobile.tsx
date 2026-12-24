"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { HeaderProps } from "@/lib/types/navigation";

const EASE = "ease-[cubic-bezier(0.25,1,0.5,1)]";

export default function HeaderMobile({
  items,
  logo,
  chat,
  exploreHref,
}: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState<number | null>(null);

  const close = () => {
    setOpen(false);
    setOpenSub(null);
  };

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && close();

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onChange);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  const line = `block h-0.5 w-7 rounded-full bg-current transition-[transform,opacity] duration-500 ${EASE} motion-reduce:transition-none`;
  const reveal = (shown: boolean) =>
    shown ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0";
  const delay = (i: number) => ({
    transitionDelay: open ? `${150 + i * 50}ms` : "0ms",
  });

  return (
    <div className="w-full lg:hidden">
      <div
        className={`relative z-20 border-b bg-white transition-colors overflow-hidden duration-300 ${
          open ? "border-black/10" : "border-transparent"
        }`}
      >
        <div className="container-header">
          <div className="flex h-[72px] items-center justify-between gap-3">
            {logo}

            <div className="flex items-center gap-2 md:gap-3">
              <div className="hidden md:block">
                {/* Static: button text is not in the CMS (the link is) */}
                <Button href={exploreHref}>Explore Experiences</Button>
              </div>

              {chat}

              {/* Hamburger */}
              <button
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => (open ? close() : setOpen(true))}
                className="flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-[4.4px] text-heading hover:text-primary"
              >
                <span
                  className={line}
                  style={{
                    transform: open
                      ? "translate3d(0,0.4rem,0) rotate(45deg)"
                      : "none",
                  }}
                />
                <span
                  className={line}
                  style={{
                    transform: open ? "translate3d(5rem,0,0)" : "none",
                    opacity: open ? 0 : 1,
                  }}
                />
                <span
                  className={line}
                  style={{
                    transform: open
                      ? "translate3d(0,-0.4rem,0) rotate(-45deg)"
                      : "none",
                  }}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`fixed inset-x-0 top-0 z-10 flex h-dvh w-full flex-col overflow-y-auto bg-white pt-[72px] transition-[clip-path,visibility] duration-500 ${EASE} motion-reduce:transition-none ${
          open
            ? "visible [clip-path:inset(0_0_0_0)]"
            : "invisible [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="w-full border-t border-black/10"
        >
          {items.map((item, i) => {
            const hasChildren = !!item.children?.length;
            const subOpen = openSub === i;

            return (
              <div
                key={`${item.label}-${item.href}`}
                style={delay(i)}
                className={`w-full border-b border-black/10 transition-[opacity,transform] duration-500 ${EASE} motion-reduce:transition-none ${reveal(open)}`}
              >
                {hasChildren ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={subOpen}
                      aria-controls={`mobile-sub-${i}`}
                      tabIndex={open ? 0 : -1}
                      onClick={() => setOpenSub(subOpen ? null : i)}
                      className="flex w-full cursor-pointer items-center justify-between px-5 py-[15px] text-left font-primary text-base font-medium leading-6 text-heading hover:text-primary"
                    >
                      {item.label}
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-500 ${EASE} ${
                          subOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      id={`mobile-sub-${i}`}
                      className={`grid w-full transition-[grid-template-rows] duration-500 ${EASE} motion-reduce:transition-none ${
                        subOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-3">
                         {item.children!.map((child, index) => (
                            <Link
                              key={`${child.href}-${index}`}
                              href={child.href}
                              onClick={close}
                              tabIndex={open && subOpen ? 0 : -1}
                              className={`block w-full py-2 pl-9 pr-5 font-primary text-[15px] font-normal leading-6 text-heading/80 transition-[opacity,transform] duration-500 ${EASE} hover:text-primary ${
                                subOpen
                                  ? "translate-y-0 opacity-100"
                                  : "-translate-y-1.5 opacity-0"
                              }`}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={close}
                    tabIndex={open ? 0 : -1}
                    className="block w-full px-5 py-[15px] font-primary text-base font-medium leading-6 text-heading hover:text-primary"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            );
          })}
        </nav>

        {/* CTA */}
        <div
          style={delay(items.length)}
          className={`mt-auto w-full px-5 pb-6 pt-8 transition-[opacity,transform] duration-500 ${EASE} motion-reduce:transition-none md:hidden [&_a]:w-full [&_a]:justify-center [&_button]:w-full ${reveal(open)}`}
        >
          {/* Static: button text is not in the CMS (the link is) */}
          <Button href={exploreHref} onClick={close}>
            Explore Experiences
          </Button>
        </div>
      </div>
    </div>
  );
}