
"use client";

import {
  ArrowRight,
  Fingerprint,
  LayoutDashboard,
  LogOut,
  Mail,
  RefreshCw,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { Badge } from "@/components/ui/badge";
import { ROLE_HOME_PATH, ROLE_LABEL } from "@/types/auth";

const GOOGLE_LINK_MESSAGES: Record<string, string> = {
  already_linked:
    "This Google account is already connected to your account.",
  account_taken:
    "This Google account is connected to another user.",
  access_denied:
    "Google account connection was cancelled.",
  invalid_state:
    "The Google connection session expired. Please try again.",
  invalid_nonce:
    "Google verification failed. Please try again.",
  error:
    "Could not connect your Google account. Please try again.",
};

export function AccountPanel() {
  const {
    user,
    refreshUser,
    logout,
    linkGoogleAccount,
  } = useAuth();

  const router = useRouter();
  const searchParams = useSearchParams();

  const [refreshing, setRefreshing] = useState(false);
  const [isLinkingGoogle, setIsLinkingGoogle] = useState(false);

  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [googleLinkError, setGoogleLinkError] = useState<string | null>(null);

  const linkResult = searchParams.get("link");

  const googleLinkSuccess =
    linkResult === "success"
      ? "Your Google account has been connected successfully."
      : null;

  const googleLinkResultError =
    linkResult && linkResult !== "success"
      ? GOOGLE_LINK_MESSAGES[linkResult] ??
        "Google account connection failed. Please try again."
      : null;

  // Remove the OAuth result from the URL after allowing the notification
  // to remain visible briefly.
  useEffect(() => {
    if (!linkResult) return;

    const timeoutId = window.setTimeout(() => {
      router.replace("/account");
    }, 5000);

    return () => window.clearTimeout(timeoutId);
  }, [linkResult, router]);

  if (!user) return null;

  async function handleRefresh() {
    setRefreshing(true);
    setStatusMessage(null);
    setStatusError(null);
    setGoogleLinkError(null);

    try {
      const updated = await refreshUser();

      if (!updated) return;

      setStatusMessage("Your account details are up to date.");
    } catch {
      setStatusError("Could not refresh your profile. Please try again.");
    } finally {
      setRefreshing(false);
    }
  }

  async function handleGoogleLink() {
    setIsLinkingGoogle(true);
    setGoogleLinkError(null);
    setStatusMessage(null);
    setStatusError(null);

    try {
      await linkGoogleAccount();
    } catch (error) {
      setGoogleLinkError(
        error instanceof Error
          ? error.message
          : "Could not start Google account connection. Please try again.",
      );

      setIsLinkingGoogle(false);
    }
  }

  function handleLogout() {
    logout();
    router.replace("/login?loggedOut=1");
  }

  return (
    <main className="bg-cream px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Badge
              variant="outline"
              className="h-7 border-terracotta/25 bg-cream-light px-3.5 text-[0.6875rem] font-semibold tracking-[0.16em] text-terracotta uppercase shadow-soft"
            >
              Your Account
            </Badge>

            <h1 className="mt-4 font-display text-3xl font-medium tracking-[-0.02em] text-charcoal sm:text-4xl">
              Welcome back, {user.name}
            </h1>

            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
              Review your profile and manage your signed-in session.
            </p>
          </div>

          <Link
            href={ROLE_HOME_PATH[user.role]}
            className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:self-auto"
          >
            <LayoutDashboard
              aria-hidden="true"
              className="size-4"
              strokeWidth={1.75}
            />
            Open {ROLE_LABEL[user.role]} dashboard
            <ArrowRight
              aria-hidden="true"
              className="size-4"
              strokeWidth={1.75}
            />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <section className="rounded-2xl border border-border/80 bg-card p-6 shadow-soft sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold text-charcoal">
                Profile details
              </h2>

              <Badge
                variant="secondary"
                className="h-6 px-3 text-xs font-semibold"
              >
                {ROLE_LABEL[user.role]}
              </Badge>
            </div>

            <dl className="mt-6 divide-y divide-border/80">
              <div className="flex items-start gap-3 py-4 first:pt-0">
                <UserRound
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-terracotta"
                  strokeWidth={1.75}
                />

                <div className="min-w-0">
                  <dt className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                    Full name
                  </dt>

                  <dd className="mt-1 break-words text-sm font-medium text-charcoal">
                    {user.name}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 py-4">
                <Mail
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-terracotta"
                  strokeWidth={1.75}
                />

                <div className="min-w-0">
                  <dt className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                    Email address
                  </dt>

                  <dd className="mt-1 break-all text-sm font-medium text-charcoal">
                    {user.email}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 py-4">
                <ShieldCheck
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-terracotta"
                  strokeWidth={1.75}
                />

                <div className="min-w-0">
                  <dt className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                    Account role
                  </dt>

                  <dd className="mt-1 text-sm font-medium text-charcoal">
                    {ROLE_LABEL[user.role]} ({user.role})
                  </dd>
                </div>
              </div>
            </dl>

            {googleLinkSuccess && (
              <p
                role="status"
                className="mt-4 rounded-xl border border-forest/20 bg-forest/5 px-4 py-3 text-sm text-forest"
              >
                {googleLinkSuccess}
              </p>
            )}

            {googleLinkResultError && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive"
              >
                {googleLinkResultError}
              </p>
            )}

            {statusMessage && (
              <p
                role="status"
                className="mt-4 rounded-xl border border-forest/20 bg-forest/5 px-4 py-3 text-sm text-forest"
              >
                {statusMessage}
              </p>
            )}

            {statusError && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive"
              >
                {statusError}
              </p>
            )}

            {googleLinkError && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive"
              >
                {googleLinkError}
              </p>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={handleRefresh}
                disabled={refreshing || isLinkingGoogle}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-cream-light px-5 text-sm font-semibold text-charcoal shadow-soft transition-colors hover:border-terracotta/40 hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-65"
              >
                <RefreshCw
                  aria-hidden="true"
                  className={refreshing ? "size-4 animate-spin" : "size-4"}
                  strokeWidth={1.75}
                />

                {refreshing ? "Refreshing…" : "Refresh profile"}
              </button>

              <button
                type="button"
                onClick={handleGoogleLink}
                disabled={isLinkingGoogle || refreshing}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-cream-light px-5 text-sm font-semibold text-charcoal shadow-soft transition-colors hover:border-terracotta/40 hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-65"
              >
                <Fingerprint
                  aria-hidden="true"
                  className="size-4"
                  strokeWidth={1.75}
                />

                {isLinkingGoogle ? "Connecting…" : "Connect Google"}
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-terracotta-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <LogOut
                  aria-hidden="true"
                  className="size-4"
                  strokeWidth={1.75}
                />

                Sign out
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
