
"use client";

import {
  ArrowUpRight,
  LayoutDashboard,
  Menu,
  Package,
  ShoppingBag,
  ShoppingCart,
  Store,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { useAuth } from "@/components/auth/AuthProvider";
import { ROLE_LABEL, type UserRole } from "@/types/auth";

import type { ReactNode } from "react";

interface DashboardNavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
}

const NAVIGATION: Record<UserRole, DashboardNavItem[]> = {
  ADMIN: [
    { label: "Overview", href: "/admin", icon: LayoutDashboard },
    { label: "Users", href: "/admin/users", icon: Users },
    { label: "Products", href: "/admin/products", icon: Package },
    { label: "Orders", href: "/admin/orders", icon: ShoppingCart },
  ],
  SELLER: [
    { label: "Overview", href: "/seller", icon: LayoutDashboard },
    { label: "My Products", href: "/seller/products", icon: Package },
    { label: "Orders", href: "/seller/orders", icon: ShoppingCart },
  ],
  CUSTOMER: [
    { label: "Overview", href: "/customer", icon: LayoutDashboard },
    { label: "My Orders", href: "/customer/orders", icon: ShoppingBag },
    { label: "Shop", href: "/products", icon: Store },
  ],
};

function SidebarContent({
  role,
  pathname,
  onNavigate,
}: {
  role: UserRole;
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border px-5 py-6">
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center gap-2"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Store size={19} />
          </span>
          <span className="hidden font-display text-xl font-semibold text-charcoal lg:block">
            KaruKotha
          </span>
        </Link>

        <div className="mt-5 hidden lg:block">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Workspace
          </p>
          <p className="mt-1 font-semibold text-charcoal">
            {ROLE_LABEL[role]}
          </p>
        </div>
      </div>

      <nav
        aria-label="Dashboard navigation"
        className="flex-1 space-y-1 px-3 py-5"
      >
        {NAVIGATION[role].map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === `/${role.toLowerCase()}`
              ? pathname === item.href
              : pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              title={item.label}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon size={19} className="shrink-0" />
              <span className="hidden lg:inline">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        <Link
          href="/"
          onClick={onNavigate}
          title="Visit marketplace"
          className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ArrowUpRight size={19} className="shrink-0" />
          <span className="hidden lg:inline">Visit Marketplace</span>
        </Link>
      </div>
    </div>
  );
}

export function DashboardShell({
  children,
}: {
  children: ReactNode;
}) {
  const { user } = useAuth();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-cream">
      {/* Desktop full sidebar and tablet compact sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-20 border-r border-border bg-card md:block lg:w-64">
        <SidebarContent role={user.role} pathname={pathname} />
      </aside>

      {/* Mobile navigation header */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card px-4 md:hidden">
        <Link
          href="/"
          className="font-display text-xl font-semibold text-charcoal"
        >
          KaruKotha
        </Link>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileMenuOpen}
          className="flex size-10 items-center justify-center rounded-lg border border-border text-charcoal"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Mobile drawer and backdrop */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute inset-0 bg-black/40"
          />

          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] border-r border-border bg-card shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-border px-5">
              <span className="font-display text-lg font-semibold">
                Navigation
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation"
                className="flex size-9 items-center justify-center rounded-lg hover:bg-muted"
              >
                <X size={19} />
              </button>
            </div>

            <SidebarContent
              role={user.role}
              pathname={pathname}
              onNavigate={() => setMobileMenuOpen(false)}
            />
          </aside>
        </div>
      )}

      {/* Main content area adjusts to sidebar width */}
      <main className="min-w-0 px-4 py-6 sm:px-6 sm:py-8 md:ml-20 lg:ml-64 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">{children}</div>
      </main>
    </div>
  );
}
