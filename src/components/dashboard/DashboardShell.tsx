
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  ShoppingCart,
  Users,
  Menu,
  X,
  LogOut,
  Store,
} from "lucide-react";

import { useAuth } from "@/components/auth/AuthProvider";
import type { UserRole } from "@/types/auth";

interface DashboardShellProps {
  role: UserRole;
  children: React.ReactNode;
}

const navigation = {
  ADMIN: [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Users", href: "/admin/users", icon: Users },
    { label: "Products", href: "/admin/products", icon: Package },
    { label: "Orders", href: "/admin/orders", icon: ShoppingCart },
  ],
  SELLER: [
    { label: "Dashboard", href: "/seller", icon: LayoutDashboard },
    { label: "My Products", href: "/seller/products", icon: Package },
    { label: "Orders", href: "/seller/orders", icon: ShoppingCart },
  ],
  CUSTOMER: [
    { label: "Dashboard", href: "/customer", icon: LayoutDashboard },
    { label: "My Orders", href: "/customer/orders", icon: ShoppingBag },
  ],
};

export default function DashboardShell({
  role,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const [drawerOpen, setDrawerOpen] = useState(false);

  const links = navigation[role];

  // Render sidebar markup without declaring a nested React component.
  function renderSidebarContent() {
    return (
      <div className="flex h-full flex-col">
        <Link
          href="/"
          className="flex items-center gap-2 border-b px-5 py-5 text-xl font-bold"
          onClick={() => setDrawerOpen(false)}
        >
          <Store className="h-6 w-6 text-primary" />
          <span>KaruKotha</span>
        </Link>

        <div className="border-b px-5 py-5">
          <p className="truncate font-semibold">
            {user?.name ?? "User"}
          </p>

          <p className="truncate text-sm text-muted-foreground">
            {user?.email}
          </p>

          <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-primary">
            {role.toLowerCase()}
          </p>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {links.map((item) => {
            const Icon = item.icon;

            const active =
              pathname === item.href ||
              (item.href !== `/${role.toLowerCase()}` &&
                pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t p-3">
          <button
            type="button"
            onClick={() => logout()}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <LogOut className="h-5 w-5" />
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r bg-background lg:block">
        {renderSidebarContent()}
      </aside>

      <div className="lg:pl-64">
        {/* Mobile header */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur lg:hidden">
          <Link href="/" className="font-bold">
            KaruKotha
          </Link>

          <button
            type="button"
            aria-label="Open dashboard menu"
            onClick={() => setDrawerOpen(true)}
            className="rounded-lg p-2 hover:bg-muted"
          >
            <Menu className="h-5 w-5" />
          </button>
        </header>

        <main className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      {/* Mobile navigation drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close dashboard menu"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-black/50"
          />

          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] bg-background shadow-xl">
            <div className="absolute right-3 top-4 z-10">
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg p-2 hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {renderSidebarContent()}
          </aside>
        </div>
      )}
    </div>
  );
}
