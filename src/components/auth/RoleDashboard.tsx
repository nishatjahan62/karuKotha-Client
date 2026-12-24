"use client";

import {
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/components/auth/AuthProvider";
import { Badge } from "@/components/ui/badge";
import { ROLE_LABEL, type UserRole } from "@/types/auth";

interface DashboardConfig {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
  readonly capabilities: readonly {
    readonly title: string;
    readonly description: string;
  }[];
}

const DASHBOARD_CONFIG: Record<UserRole, DashboardConfig> = {
  CUSTOMER: {
    eyebrow: "Customer Dashboard",
    title: "Your handmade finds start here.",
    description:
      "Explore traditional and contemporary crafts, keep your profile details current, and manage your KaruKotha experience.",
    icon: ShoppingBag,
    capabilities: [
      {
        title: "Discover crafts",
        description:
          "Browse handmade products from independent artisans and small businesses.",
      },
      {
        title: "Customer orders",
        description:
          "Your customer account is ready for order tracking and checkout flows.",
      },
      {
        title: "Profile & session",
        description:
          "Review your account details and keep your signed-in session secure.",
      },
    ],
  },
  SELLER: {
    eyebrow: "Seller Dashboard",
    title: "Share your craft with KaruKotha.",
    description:
      "This role-protected space is reserved for seller accounts managing handmade products and customer orders.",
    icon: Store,
    capabilities: [
      {
        title: "Product management",
        description:
          "Seller access can create and maintain handmade product listings.",
      },
      {
        title: "Seller orders",
        description:
          "Track incoming orders and update fulfilment status for your pieces.",
      },
      {
        title: "Profile & session",
        description:
          "Review your account details and keep your signed-in session secure.",
      },
    ],
  },
  ADMIN: {
    eyebrow: "Admin Dashboard",
    title: "Oversee the KaruKotha marketplace.",
    description:
      "This protected area is reserved for administrators with marketplace management responsibilities.",
    icon: ShieldCheck,
    capabilities: [
      {
        title: "User management",
        description:
          "Review customer and seller accounts across the marketplace.",
      },
      {
        title: "Product moderation",
        description:
          "Keep product listings accurate, active, and ready for customers.",
      },
      {
        title: "Order monitoring",
        description:
          "Follow marketplace orders and support smooth fulfilment.",
      },
    ],
  },
};

export function RoleDashboard({ role }: { readonly role: UserRole }) {
  const { user } = useAuth();
  if (!user) return null;

  const config = DASHBOARD_CONFIG[role];
  const Icon = config.icon;

  return (
    <main className="bg-cream px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-border/80 bg-card shadow-raised">
        <div className="relative overflow-hidden bg-forest px-6 py-8 text-cream-light sm:px-10 sm:py-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-16 size-48 rounded-full border border-sand/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-24 size-52 rounded-full bg-forest-light/50 blur-2xl"
          />

          <div className="relative">
            <Badge
              variant="outline"
              className="h-7 border-sand/40 bg-sand/10 px-3.5 text-[0.6875rem] font-semibold tracking-[0.16em] text-sand uppercase"
            >
              <Sparkles aria-hidden="true" className="size-3" />
              {config.eyebrow}
            </Badge>

            <h1 className="mt-4 max-w-2xl font-display text-3xl leading-tight font-medium tracking-[-0.02em] text-cream-light sm:text-4xl">
              {config.title}
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-cream-light/75 sm:text-base">
              {config.description}
            </p>

            <p className="mt-5 text-xs font-medium tracking-[0.12em] text-cream-light/60 uppercase">
              Signed in as {user.name} · {ROLE_LABEL[role]}
            </p>
          </div>
        </div>

        <div className="grid gap-4 p-6 sm:grid-cols-3 sm:p-8 lg:p-10">
          {config.capabilities.map((capability) => (
            <article
              key={capability.title}
              className="rounded-2xl border border-border/80 bg-cream-light p-5 shadow-soft"
            >
              <span className="flex size-10 items-center justify-center rounded-xl bg-terracotta/10 text-terracotta">
                <Icon
                  aria-hidden="true"
                  className="size-5"
                  strokeWidth={1.75}
                />
              </span>
              <h2 className="mt-4 font-display text-lg font-semibold text-charcoal">
                {capability.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {capability.description}
              </p>
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-border px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p className="text-sm text-muted-foreground">
            This protected area is available to {ROLE_LABEL[role]} accounts.
          </p>
          <Link
            href="/account"
            className="inline-flex items-center gap-2 self-start text-sm font-semibold text-terracotta underline-offset-4 transition-colors hover:text-terracotta-dark hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:self-auto"
          >
            View account details
            <ArrowRight
              aria-hidden="true"
              className="size-4"
              strokeWidth={1.75}
            />
          </Link>
        </div>
      </div>
    </main>
  );
}
