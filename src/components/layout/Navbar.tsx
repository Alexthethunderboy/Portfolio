"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/data/site";

export default function Navbar() {
  const pathname = usePathname();
  // Prerendered source paths can differ from the browser URL on Vercel.
  const [activePathname, setActivePathname] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setActivePathname(pathname);
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");

    const focusable = menuPanelRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    focusable?.[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <header className="pointer-events-none site-header fixed inset-x-0 top-0 z-50">
      <div className="site-shell pointer-events-auto flex min-h-16 items-center justify-between md:min-h-20">
        <Link href="/" aria-label="Thunderboy home" className="flex min-h-11 shrink-0 items-center">
          <Image
            src="/brand/logos/thunderboy-wordmark-white.svg"
            alt="Thunderboy"
            width={170}
            height={34}
            priority
            className="h-auto w-[122px] sm:w-[138px]"
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = activePathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 min-w-11 items-center justify-center text-base font-bold underline-offset-8 transition-colors duration-200 ${
                  active ? "text-white underline decoration-voltage decoration-[3px]" : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          ref={toggleButtonRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setIsOpen((open) => !open)}
          className="flex size-11 items-center justify-center rounded-full border border-white/[0.15] text-white transition-colors hover:bg-white/10 md:hidden"
        >
          <span aria-hidden="true" className="relative block h-4 w-5">
            <span
              className={`absolute left-0 top-[3px] h-px w-5 bg-current transition-transform duration-200 ${
                isOpen ? "translate-y-[5px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute bottom-[3px] left-0 h-px w-5 bg-current transition-transform duration-200 ${
                isOpen ? "-translate-y-[5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {isOpen && (
        <div
          ref={menuPanelRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="pointer-events-auto fixed inset-0 -z-10 flex items-center bg-carbon/95 px-6 pt-24 backdrop-blur-3xl md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex w-full flex-col items-stretch">
            {NAV_ITEMS.map((item) => {
              const active = activePathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`display-heading border-b border-white/10 py-5 text-left text-5xl transition-colors ${
                    active ? "text-voltage" : "text-white/70 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
