"use client";

import { ArrowLeft, Loader2, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { Badge } from "@/components/ui/badge";
import {
  ROLE_HOME_PATH,
  ROLE_LABEL,
  type UserRole,
} from "@/types/auth";

interface ProtectedRouteProps {
  readonly children: ReactNode;
  readonly allowedRoles?: readonly UserRole[];
}

function SessionLoading({ label }: { readonly label: string }) {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-cream px-4 py-16">
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center gap-3 text-center"
      >
        <Loader2
          aria-hidden="true"
          className="size-7 animate-spin text-terracotta"
          strokeWidth={1.75}
        />
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
      </div>
    </main>
  );
}

function RoleDenied({
  userRole,
  allowedRoles,
}: {
  readonly userRole: UserRole;
  readonly allowedRoles: readonly UserRole[];
}) {
  const allowedLabels = allowedRoles.map((role) => ROLE_LABEL[role]).join(" or ");

  return (
    <main className="bg-cream px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl rounded-[1.75rem] border border-border/80 bg-card px-6 py-10 text-center shadow-raised sm:px-10">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full border border-destructive/20 bg-destructive/10 text-destructive">
          <ShieldAlert
            aria-hidden="true"
            className="size-6"
            strokeWidth={1.75}
          />
        </span>

        <Badge
          variant="outline"
          className="mt-5 h-7 border-destructive/25 bg-destructive/5 px-3.5 text-[0.6875rem] font-semibold tracking-[0.16em] text-destructive uppercase"
        >
          403 Forbidden
        </Badge>

        <h1 className="mt-4 font-display text-3xl font-medium tracking-[-0.02em] text-charcoal">
          This area is not available for your role
        </h1>

        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          You are signed in as a {ROLE_LABEL[userRole]}. This page requires a{" "}
          {allowedLabels} account.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={ROLE_HOME_PATH[userRole]}
            className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-terracotta-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Go to my dashboard
          </Link>
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-cream-light px-6 text-sm font-semibold text-charcoal transition-colors hover:border-terracotta/40 hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}

export function ProtectedRoute({
  children,
  allowedRoles,
}: ProtectedRouteProps) {
  const { user, status, sessionExpired } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (status !== "unauthenticated") return;

    const search = typeof window !== "undefined" ? window.location.search : "";
    const params = new URLSearchParams({
      next: `${pathname}${search}`,
    });

    if (sessionExpired) {
      params.set("expired", "1");
    }

    router.replace(`/login?${params.toString()}`);
  }, [pathname, router, sessionExpired, status]);

  if (status === "loading") {
    return <SessionLoading label="Checking your session…" />;
  }

  if (status === "unauthenticated" || !user) {
    return <SessionLoading label="Redirecting to sign in…" />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <RoleDenied userRole={user.role} allowedRoles={allowedRoles} />;
  }

  return <>{children}</>;
}
