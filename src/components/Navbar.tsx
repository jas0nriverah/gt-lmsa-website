"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { chapterInfo } from "@/lib/site-data";
import { ENGAGE_URL } from "@/lib/engage";
import { navLinks } from "@/lib/nav-links";

function isCurrentPage(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header className="site-header sticky top-0 z-50 border-b border-gt-gold/30 bg-[#fffcf6]/95 backdrop-blur">
      <nav
        className="mx-auto flex max-w-[76rem] items-center justify-between gap-4 px-4 py-2.5 sm:px-6"
        aria-label="Main navigation"
      >
        <Link href="/" className="flex shrink-0 items-center gap-2.5 rounded-md">
          <Image
            src="/lmsa-logo.png"
            alt=""
            width={42}
            height={42}
            className="rounded-full ring-1 ring-gt-gold/40"
            priority
          />
          <span className="leading-tight">
            <span className="block text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gt-dark-gold sm:text-[0.68rem]">
              Georgia Tech
            </span>
            <span className="block text-base font-black text-gt-navy sm:text-lg">LMSA PLUS</span>
            <span className="sr-only">{chapterInfo.fullName}</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = isCurrentPage(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-2 py-2 text-sm font-semibold transition-colors xl:px-3 ${
                  active
                    ? "text-gt-navy underline decoration-[#b84731] decoration-2 underline-offset-[0.65rem]"
                    : "text-slate-600 hover:text-gt-navy"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <a href={ENGAGE_URL} className="button button-primary text-sm max-lg:!hidden">
          Join on Engage <span aria-hidden="true">↗</span>
        </a>

        <button
          ref={buttonRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={`${isOpen ? "Close" : "Open"} navigation menu`}
          onClick={() => setIsOpen((value) => !value)}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gt-cream text-gt-navy hover:bg-gt-cream-deep lg:hidden"
        >
          <span className="flex flex-col gap-1.5" aria-hidden="true">
            <span className={`block h-0.5 w-5 bg-current ${isOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-5 bg-current ${isOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-5 bg-current ${isOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!isOpen}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 sm:px-6 lg:hidden"
      >
        <div className="mx-auto grid max-w-7xl gap-1">
          {navLinks.map((link) => {
            const active = isCurrentPage(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setIsOpen(false)}
                className={`rounded-md px-4 py-3 font-semibold ${
                  active ? "bg-gt-cream text-gt-navy" : "text-slate-700 hover:bg-gt-cream hover:text-gt-navy"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a href={ENGAGE_URL} className="button button-primary mt-3">
            Join on Engage <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}
