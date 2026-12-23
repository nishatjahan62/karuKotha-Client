"use client";

import { Menu, Search, ShoppingCart, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "About", href: "/about" },
] as const;

const MOBILE_MENU_ID = "mobile-navigation";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const iconLinkClass = `inline-flex size-10 items-center justify-center rounded-full text-charcoal transition-colors duration-200 hover:bg-cream-dark hover:text-terracotta ${focusRing}`;

const loginButtonClass = `items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-200 hover:bg-terracotta-dark hover:shadow-raised active:scale-[0.98] ${focusRing}`;

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    const handleDesktopChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false);
    };

    desktopQuery.addEventListener("change", handleDesktopChange);
    return () =>
      desktopQuery.removeEventListener("change", handleDesktopChange);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 h-20 border-b border-border/80 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-content items-center justify-between px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">
          <Link
            href="/"
            aria-label="KaruKotha home"
            onClick={closeMenu}
            className={`justify-self-start rounded-md font-display text-[1.65rem] leading-none font-semibold tracking-[-0.02em] text-charcoal transition-opacity duration-200 hover:opacity-80 ${focusRing}`}
          >
            Karu<span className="text-terracotta">Kotha</span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`group relative inline-flex items-center rounded-md px-3.5 py-2 text-eyebrow uppercase text-charcoal/75 transition-colors duration-200 hover:text-terracotta ${focusRing}`}
                  >
                    <span className="relative">
                      {link.label}
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1 left-0 h-px w-0 bg-terracotta transition-[width] duration-300 ease-out group-hover:w-full"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-self-end gap-0.5 sm:gap-1">
            <Link
              href="/search"
              aria-label="Search"
              onClick={closeMenu}
              className={iconLinkClass}
            >
              <Search
                aria-hidden="true"
                className="size-5"
                strokeWidth={1.75}
              />
            </Link>
            <Link
              href="/cart"
              aria-label="Shopping cart"
              onClick={closeMenu}
              className={iconLinkClass}
            >
              <ShoppingCart
                aria-hidden="true"
                className="size-5"
                strokeWidth={1.75}
              />
            </Link>
            <Link
              href="/login"
              onClick={closeMenu}
              className={`ml-2 hidden h-10 lg:inline-flex ${loginButtonClass}`}
            >
              Login
            </Link>
            <button
              type="button"
              aria-label={
                isMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={isMenuOpen}
              aria-controls={MOBILE_MENU_ID}
              onClick={() => setIsMenuOpen((open) => !open)}
              className={`ml-1 inline-flex size-10 items-center justify-center rounded-full text-charcoal transition-colors duration-200 hover:bg-cream-dark hover:text-terracotta lg:hidden ${focusRing}`}
            >
              {isMenuOpen ? (
                <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
              ) : (
                <Menu
                  aria-hidden="true"
                  className="size-5"
                  strokeWidth={1.75}
                />
              )}
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <>
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close navigation menu"
            onClick={closeMenu}
            className="fixed inset-0 top-20 z-40 cursor-default bg-charcoal/25 backdrop-blur-[2px] lg:hidden"
          />
          <div className="fixed inset-x-0 top-20 z-50 max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-border bg-cream-light shadow-floating lg:hidden">
            <nav
              id={MOBILE_MENU_ID}
              aria-label="Mobile navigation"
              className="mx-auto max-w-content px-4 pb-6 pt-3 sm:px-6 lg:px-8"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className={`block rounded-lg px-3 py-3 font-display text-xl font-medium text-charcoal transition-colors duration-200 hover:bg-cream-dark hover:text-terracotta ${focusRing}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/login"
                onClick={closeMenu}
                className={`mt-4 flex h-12 w-full ${loginButtonClass}`}
              >
                Login
              </Link>
            </nav>
          </div>
        </>
      )}
    </>
  );
}
