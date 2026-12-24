
"use client";

import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { FcGoogle } from "react-icons/fc";
import { useAuth } from "@/components/auth/AuthProvider";
import { ApiError } from "@/lib/api";
import { getGoogleSignInUrl } from "@/lib/auth-api";
import { getOAuthErrorMessage } from "@/lib/auth-messages";
import {
  getSafeRedirectPath,
  resolvePostLoginPath,
} from "@/lib/auth-routes";
import {
  validateLogin,
  type LoginFieldErrors,
} from "@/lib/auth-validation";

const inputClass =
  "h-12 w-full rounded-xl border border-input bg-cream-light px-4 text-sm text-charcoal shadow-soft transition-colors placeholder:text-muted-foreground/65 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/20 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/15";

const demoAccounts = [
  { label: "Admin", email: "admin@karukotha.com" },
  { label: "Seller", email: "ayesha@karukotha.com" },
  { label: "Customer", email: "customer@karukotha.com" },
];

export function LoginForm() {
  const auth = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const nextParam = searchParams.get("next");
  const safeNext = getSafeRedirectPath(nextParam);
  const registered = searchParams.get("registered") === "1";
  const loggedOut = searchParams.get("loggedOut") === "1";
  const expired =
    searchParams.get("expired") === "1" || auth.sessionExpired;
  const oauthError = searchParams.get("oauthError");
  const initialEmail = searchParams.get("email") ?? "";

  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const googleSignInUrl = getGoogleSignInUrl();

  const registerHref = safeNext
    ? `/register?next=${encodeURIComponent(safeNext)}`
    : "/register";

  useEffect(() => {
    if (auth.status === "authenticated" && auth.user) {
      router.replace(resolvePostLoginPath(safeNext, auth.user.role));
    }
  }, [auth.status, auth.user, router, safeNext]);

  const queryNotice = oauthError
    ? { type: "error" as const, text: getOAuthErrorMessage(oauthError) }
    : expired
      ? {
          type: "error" as const,
          text: "Your session has expired. Please sign in again.",
        }
      : registered
        ? {
            type: "success" as const,
            text: "Your account has been created. Sign in to continue.",
          }
        : loggedOut
          ? { type: "success" as const, text: "You have been signed out." }
          : null;

  const notice = formError
    ? { type: "error" as const, text: formError }
    : queryNotice;

  function handleDemoAccount(email: string) {
    setEmail(email);
    setPassword("");
    setErrors({});
    setFormError(null);
  }

  if (auth.status === "loading") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex items-center gap-3 rounded-xl border border-border bg-cream-light px-4 py-5 text-sm text-muted-foreground"
      >
        <Loader2
          aria-hidden="true"
          className="size-4 animate-spin text-terracotta"
        />
        Checking your session…
      </div>
    );
  }

  if (auth.status === "authenticated") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex items-center gap-3 rounded-xl border border-border bg-cream-light px-4 py-5 text-sm text-muted-foreground"
      >
        <Loader2
          aria-hidden="true"
          className="size-4 animate-spin text-terracotta"
        />
        Taking you to your dashboard…
      </div>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting) return;

    setFormError(null);

    const input = {
      email: email.trim(),
      password,
    };

    const nextErrors = validateLogin(input);
    setErrors(nextErrors);

    if (nextErrors.email || nextErrors.password) return;

    setSubmitting(true);

    try {
      const user = await auth.login(input);

      router.replace(resolvePostLoginPath(safeNext, user.role));
    } catch (error) {
      if (error instanceof ApiError) {
        setFormError(error.message);

        if (error.status === 401) {
          setPassword("");
        }
      } else {
        setFormError(
          "Unable to reach the server. Please check your connection and try again.",
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      {/* Demo Accounts */}
      <div className="mb-5 rounded-xl border border-border bg-cream-light p-4">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Demo Accounts
        </p>

        <div className="grid grid-cols-3 gap-2">
          {demoAccounts.map((account) => (
            <button
              key={account.email}
              type="button"
              onClick={() => handleDemoAccount(account.email)}
              className="rounded-lg border border-border bg-background px-2 py-2.5 text-xs font-semibold text-charcoal transition-colors hover:border-terracotta hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {account.label}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {notice && (
          <div
            role={notice.type === "error" ? "alert" : "status"}
            className={
              notice.type === "error"
                ? "flex items-start gap-2.5 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm leading-6 text-destructive"
                : "flex items-start gap-2.5 rounded-xl border border-forest/20 bg-forest/5 px-4 py-3 text-sm leading-6 text-forest"
            }
          >
            {notice.type === "error" ? (
              <AlertCircle
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0"
                strokeWidth={1.9}
              />
            ) : (
              <CheckCircle2
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0"
                strokeWidth={1.9}
              />
            )}

            <p>{notice.text}</p>
          </div>
        )}

        {/* Email */}
        <div>
          <label
            htmlFor="login-email"
            className="text-sm font-medium text-charcoal"
          >
            Email address
          </label>

          <div className="relative mt-2">
            <Mail
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              strokeWidth={1.75}
            />

            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setErrors((current) => ({
                  ...current,
                  email: undefined,
                }));
                setFormError(null);
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "login-email-error" : undefined
              }
              placeholder="you@example.com"
              className={`${inputClass} pl-11`}
            />
          </div>

          {errors.email && (
            <p
              id="login-email-error"
              className="mt-1.5 text-xs font-medium text-destructive"
            >
              {errors.email}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="login-password"
            className="text-sm font-medium text-charcoal"
          >
            Password
          </label>

          <div className="relative mt-2">
            <Lock
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              strokeWidth={1.75}
            />

            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setErrors((current) => ({
                  ...current,
                  password: undefined,
                }));
                setFormError(null);
              }}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "login-password-error" : undefined
              }
              placeholder="Enter your password"
              className={`${inputClass} pl-11 pr-12`}
            />

            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-xl text-muted-foreground transition-colors hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring"
            >
              {showPassword ? (
                <EyeOff
                  aria-hidden="true"
                  className="size-4"
                  strokeWidth={1.75}
                />
              ) : (
                <Eye
                  aria-hidden="true"
                  className="size-4"
                  strokeWidth={1.75}
                />
              )}
            </button>
          </div>

          {errors.password && (
            <p
              id="login-password-error"
              className="mt-1.5 text-xs font-medium text-destructive"
            >
              {errors.password}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-0 disabled:pointer-events-none disabled:opacity-65"
        >
          {submitting ? (
            <>
              <Loader2
                aria-hidden="true"
                className="size-4 animate-spin"
                strokeWidth={1.9}
              />
              Signing in…
            </>
          ) : (
            "Sign in"
          )}
        </button>
      </form>

      {/* Google Sign In */}
      <div className="my-6 flex items-center gap-3">
        <span aria-hidden="true" className="h-px flex-1 bg-border" />

        <span className="text-[0.6875rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
          or continue with
        </span>

        <span aria-hidden="true" className="h-px flex-1 bg-border" />
      </div>

      {googleSignInUrl ? (
        <a
          href={googleSignInUrl}
          className="flex h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-border bg-cream-light text-sm font-semibold text-charcoal shadow-soft transition-colors hover:border-terracotta/40 hover:bg-cream-dark/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <FcGoogle aria-hidden="true" className="size-5" />
          Continue with Google
        </a>
      ) : null}

      {/* Register Link */}
      <p className="mt-6 text-center text-sm text-muted-foreground">
        New to KaruKotha?{" "}
        <Link
          href={registerHref}
          className="font-semibold text-terracotta underline-offset-4 transition-colors hover:text-terracotta-dark hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
