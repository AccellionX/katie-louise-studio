"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/site";
import { useCart } from "./CartProvider";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { itemCount, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const solid = !isHome || scrolled || menuOpen;
  const text = solid ? "text-foreground" : "text-white";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid ? "border-b border-line/80 bg-background/95 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <Link
          href="/"
          className={`max-w-[42%] font-serif text-[11px] leading-tight tracking-[0.16em] whitespace-nowrap sm:max-w-none sm:text-sm sm:tracking-[0.22em] lg:text-base ${text}`}
        >
          {site.logo}
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm tracking-wide transition-opacity hover:opacity-70 ${text} ${
                pathname === item.href || pathname.startsWith(`${item.href}/`) ? "opacity-100" : "opacity-80"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={openCart}
            className={`relative inline-flex items-center ${text}`}
            aria-label={`Open cart, ${itemCount} items`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M6 7h15l-1.4 8.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.7L5.2 4H3" />
              <circle cx="10" cy="20" r="1.2" fill="currentColor" stroke="none" />
              <circle cx="17" cy="20" r="1.2" fill="currentColor" stroke="none" />
            </svg>
            {itemCount > 0 ? (
              <span className="absolute -right-2 -top-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] text-accent-ink">
                {itemCount}
              </span>
            ) : null}
          </button>
          <Link
            href="/quote"
            className="whitespace-nowrap bg-accent px-3 py-2 text-[11px] tracking-[0.12em] text-accent-ink sm:px-4 sm:text-xs sm:tracking-[0.16em]"
          >
            Get a quote
          </Link>
          <button
            type="button"
            className={`lg:hidden ${text}`}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-line bg-background px-5 py-6 lg:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="font-serif text-2xl">
                {item.label}
              </Link>
            ))}
            <Link href="/quote" className="mt-2 bg-accent px-4 py-3 text-center text-sm tracking-[0.16em] text-accent-ink">
              Get a quote
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
