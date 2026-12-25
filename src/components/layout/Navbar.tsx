
"use client";

import {
  LayoutDashboard,
  LogOut,
  Menu,
  ShoppingCart,
  UserRound,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { useAuth } from "@/components/auth/AuthProvider";
import { useCart } from "@/components/cart/CartProvider";
import { ROLE_HOME_PATH } from "@/types/auth";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "About", href: "/#about" },
] as const;

const MOBILE_MENU_ID = "mobile-navigation";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

const iconLinkClass =
  "relative inline-flex size-10 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-cream-dark hover:text-terracotta";

const mobileAuthLinkClass =
  "flex w-full items-center gap-2 rounded-lg px-3 py-3 text-sm font-medium text-charcoal transition-colors hover:bg-cream-dark hover:text-terracotta";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const router = useRouter();

  const { user, status, logout } = useAuth();
  const { itemsCount } = useCart();

  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    router.replace("/login?loggedOut=1");
  };

  const roleDashboardLabel =
    user?.role === "ADMIN"
      ? "Admin dashboard"
      : user?.role === "SELLER"
        ? "Seller dashboard"
        : "Customer dashboard";

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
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
      if (event.matches) closeMenu();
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
            className={`justify-self-start rounded-md font-display text-[1.65rem] font-semibold tracking-tight text-charcoal ${focusRing}`}
          >
            Karu<span className="text-terracotta">Kotha</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:block"
          >
            <ul className="flex items-center gap-0.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`rounded-md px-3.5 py-2 text-sm font-medium text-charcoal/75 transition-colors hover:text-terracotta ${focusRing}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-self-end gap-1">
            {status === "loading" ? (
              <span className="hidden h-8 w-20 animate-pulse rounded-full bg-cream-dark sm:inline-block" />
            ) : user ? (
              <>
                {user.role === "CUSTOMER" && (
                  <Link
                    href="/cart"
                    aria-label={`Shopping cart, ${itemsCount} items`}
                    onClick={closeMenu}
                    className={iconLinkClass}
                    title="Shopping Cart"
                  >
                    <ShoppingCart className="size-5" />

                    {itemsCount > 0 && (
                      <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-terracotta text-[10px] font-bold text-white">
                        {itemsCount > 99 ? "99+" : itemsCount}
                      </span>
                    )}
                  </Link>
                )}

                <Link
                  href="/account"
                  aria-label={`Account for ${user.name}`}
                  onClick={closeMenu}
                  className={`hidden items-center gap-2 rounded-full border border-border bg-cream-light/70 px-3 py-1.5 text-xs font-semibold text-charcoal hover:text-terracotta sm:inline-flex ${focusRing}`}
                >
                  <UserRound className="size-4 text-terracotta" />
                  <span className="max-w-28 truncate">{user.name}</span>
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Sign out"
                  title="Sign out"
                  className={`hidden sm:inline-flex ${iconLinkClass}`}
                >
                  <LogOut className="size-5" />
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={`hidden h-9 items-center rounded-full px-3.5 text-sm font-medium text-charcoal hover:bg-cream-dark sm:inline-flex ${focusRing}`}
                >
                  Sign in
                </Link>

                <Link
                  href="/register"
                  className={`hidden h-9 items-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-terracotta-dark sm:inline-flex ${focusRing}`}
                >
                  Join
                </Link>
              </>
            )}

            <button
              type="button"
              aria-label={
                isMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={isMenuOpen}
              aria-controls={MOBILE_MENU_ID}
              onClick={() => setIsMenuOpen((open) => !open)}
              className={`ml-1 inline-flex size-10 items-center justify-center rounded-full text-charcoal hover:bg-cream-dark lg:hidden ${focusRing}`}
            >
              {isMenuOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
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
            className="fixed inset-0 top-20 z-40 bg-charcoal/25 backdrop-blur-[2px] lg:hidden"
          />

          <div className="fixed inset-x-0 top-20 z-50 max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-border bg-cream-light shadow-floating lg:hidden">
            <nav
              id={MOBILE_MENU_ID}
              aria-label="Mobile navigation"
              className="mx-auto max-w-content px-4 pb-6 pt-3 sm:px-6"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="block rounded-lg px-3 py-3 font-display text-xl font-medium text-charcoal hover:bg-cream-dark hover:text-terracotta"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}

                <li className="mt-3 border-t border-border pt-4">
                  {status === "loading" ? (
                    <p className="px-3 py-3 text-sm text-muted-foreground">
                      Checking your session...
                    </p>
                  ) : user ? (
                    <div className="space-y-1">
                      <div className="px-3 pb-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Signed in as
                        </p>
                        <p className="mt-1 truncate text-sm font-semibold text-charcoal">
                          {user.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {user.email}
                        </p>
                      </div>

                      {user.role === "CUSTOMER" && (
                        <Link
                          href="/cart"
                          onClick={closeMenu}
                          className={mobileAuthLinkClass}
                        >
                          <ShoppingCart className="size-4 text-terracotta" />
                          My Cart
                          <span className="ml-auto rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                            {itemsCount}
                          </span>
                        </Link>
                      )}

                      <Link
                        href={ROLE_HOME_PATH[user.role]}
                        onClick={closeMenu}
                        className={mobileAuthLinkClass}
                      >
                        <LayoutDashboard className="size-4 text-terracotta" />
                        {roleDashboardLabel}
                      </Link>

                      <Link
                        href="/account"
                        onClick={closeMenu}
                        className={mobileAuthLinkClass}
                      >
                        <UserRound className="size-4 text-terracotta" />
                        Account
                      </Link>

                      <button
                        type="button"
                        onClick={handleLogout}
                        className={`${mobileAuthLinkClass} text-left text-terracotta`}
                      >
                        <LogOut className="size-4" />
                        Sign out
                      </button>
                    </div>
                  ) : (
                    <div className="grid gap-2">
                      <Link
                        href="/login"
                        onClick={closeMenu}
                        className={`${mobileAuthLinkClass} justify-center border border-border`}
                      >
                        Sign in
                      </Link>

                      <Link
                        href="/register"
                        onClick={closeMenu}
                        className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground"
                      >
                        Create account
                      </Link>
                    </div>
                  )}
                </li>
              </ul>
            </nav>
          </div>
        </>
      )}
    </>
  );
}
