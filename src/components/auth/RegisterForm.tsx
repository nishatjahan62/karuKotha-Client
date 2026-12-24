"use client";

import {
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { ApiError } from "@/lib/api";
import { registerCustomer } from "@/lib/auth-api";
import {
  getSafeRedirectPath,
  resolvePostLoginPath,
} from "@/lib/auth-routes";
import {
  validateRegister,
  type RegisterFieldErrors,
} from "@/lib/auth-validation";

const inputClass =
  "h-12 w-full rounded-xl border border-input bg-cream-light px-4 text-sm text-charcoal shadow-soft transition-colors placeholder:text-muted-foreground/65 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/20 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/15";

export function RegisterForm() {
  const auth = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextParam = searchParams.get("next");
  const safeNext = getSafeRedirectPath(nextParam);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<RegisterFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const loginHref = safeNext
    ? `/login?next=${encodeURIComponent(safeNext)}`
    : "/login";

  useEffect(() => {
    if (auth.status === "authenticated" && auth.user) {
      router.replace(resolvePostLoginPath(safeNext, auth.user.role));
    }
  }, [auth.status, auth.user, router, safeNext]);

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
      name: name.trim(),
      email: email.trim(),
      password,
      confirmPassword,
    };
    const nextErrors = validateRegister(input);
    setErrors(nextErrors);

    if (
      nextErrors.name ||
      nextErrors.email ||
      nextErrors.password ||
      nextErrors.confirmPassword
    ) {
      return;
    }

    setSubmitting(true);

    try {
      await registerCustomer({
        name: input.name,
        email: input.email,
        password: input.password,
      });

      const params = new URLSearchParams({
        registered: "1",
        email: input.email,
      });
      if (safeNext) params.set("next", safeNext);

      router.replace(`/login?${params.toString()}`);
    } catch (error) {
      if (error instanceof ApiError) {
        setFormError(error.message);
        if (error.status === 409) {
          setErrors((current) => ({ ...current, email: error.message }));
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
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {formError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm leading-6 text-destructive"
          >
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0"
              strokeWidth={1.9}
            />
            <p>{formError}</p>
          </div>
        )}

        <div>
          <label
            htmlFor="register-name"
            className="text-sm font-medium text-charcoal"
          >
            Full name
          </label>
          <div className="relative mt-2">
            <UserRound
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              strokeWidth={1.75}
            />
            <input
              id="register-name"
              name="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setErrors((current) => ({ ...current, name: undefined }));
                setFormError(null);
              }}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "register-name-error" : undefined}
              placeholder="Your full name"
              className={`${inputClass} pl-11`}
            />
          </div>
          {errors.name && (
            <p
              id="register-name-error"
              className="mt-1.5 text-xs font-medium text-destructive"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="register-email"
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
              id="register-email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setErrors((current) => ({ ...current, email: undefined }));
                setFormError(null);
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "register-email-error" : undefined
              }
              placeholder="you@example.com"
              className={`${inputClass} pl-11`}
            />
          </div>
          {errors.email && (
            <p
              id="register-email-error"
              className="mt-1.5 text-xs font-medium text-destructive"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="register-password"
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
              id="register-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setErrors((current) => ({
                  ...current,
                  password: undefined,
                  confirmPassword: undefined,
                }));
                setFormError(null);
              }}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password
                  ? "register-password-hint register-password-error"
                  : "register-password-hint"
              }
              placeholder="Create a password"
              className={`${inputClass} pl-11 pr-12`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "Hide passwords" : "Show passwords"}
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
          <p
            id="register-password-hint"
            className="mt-1.5 text-xs text-muted-foreground"
          >
            Use at least 8 characters and up to 72 bytes.
          </p>
          {errors.password && (
            <p
              id="register-password-error"
              className="mt-1.5 text-xs font-medium text-destructive"
            >
              {errors.password}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="register-confirm-password"
            className="text-sm font-medium text-charcoal"
          >
            Confirm password
          </label>
          <div className="relative mt-2">
            <Lock
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              strokeWidth={1.75}
            />
            <input
              id="register-confirm-password"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => {
                setConfirmPassword(event.target.value);
                setErrors((current) => ({
                  ...current,
                  confirmPassword: undefined,
                }));
                setFormError(null);
              }}
              aria-invalid={Boolean(errors.confirmPassword)}
              aria-describedby={
                errors.confirmPassword
                  ? "register-confirm-password-error"
                  : undefined
              }
              placeholder="Repeat your password"
              className={`${inputClass} pl-11 pr-12`}
            />
          </div>
          {errors.confirmPassword && (
            <p
              id="register-confirm-password-error"
              className="mt-1.5 text-xs font-medium text-destructive"
            >
              {errors.confirmPassword}
            </p>
          )}
        </div>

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
              Creating account…
            </>
          ) : (
            "Create account"
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href={loginHref}
          className="font-semibold text-terracotta underline-offset-4 transition-colors hover:text-terracotta-dark hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
