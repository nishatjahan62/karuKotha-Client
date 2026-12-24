"use client";

import { Loader2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { resolvePostLoginPath } from "@/lib/auth-routes";

export function OAuthReturnHandler() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { loginWithGoogleCode } = useAuth();
  const processedRef = useRef<string | null>(null);
  const mountedRef = useRef(true);

  const code = searchParams.get("code");
  const oauthError = searchParams.get("error");
  const signature = code
    ? `code:${code}`
    : oauthError
      ? `error:${oauthError}`
      : null;

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!signature || processedRef.current === signature) return;
    processedRef.current = signature;

    if (oauthError) {
      router.replace(
        `/login?oauthError=${encodeURIComponent(oauthError)}`,
      );
      return;
    }

    if (!code) return;

    loginWithGoogleCode(code)
      .then((user) => {
        if (!mountedRef.current || processedRef.current !== signature) return;
        router.replace(resolvePostLoginPath(null, user.role));
      })
      .catch(() => {
        if (!mountedRef.current || processedRef.current !== signature) return;
        router.replace("/login?oauthError=exchange_failed");
      });
  }, [code, loginWithGoogleCode, oauthError, router, signature]);

  if (!signature || oauthError) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-cream/90 p-4 backdrop-blur-sm">
      <div
        role="status"
        aria-live="polite"
        className="flex max-w-sm flex-col items-center rounded-2xl border border-border bg-card px-6 py-7 text-center shadow-raised"
      >
        <Loader2
          aria-hidden="true"
          className="size-7 animate-spin text-terracotta"
          strokeWidth={1.75}
        />
        <p className="mt-4 font-display text-lg font-semibold text-charcoal">
          Completing Google sign-in
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Please wait while we secure your session.
        </p>
      </div>
    </div>
  );
}
