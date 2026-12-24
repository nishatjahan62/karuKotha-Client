import {
  USER_ROLES,
  type AuthSession,
  type AuthUser,
  type UserRole,
} from "@/types/auth";

export const AUTH_STORAGE_KEY = "karukotha.auth.session";
export const UNAUTHORIZED_EVENT = "karukotha:auth-unauthorized";

function isUserRole(value: unknown): value is UserRole {
  return (
    typeof value === "string" &&
    (USER_ROLES as readonly string[]).includes(value)
  );
}

function isAuthUser(value: unknown): value is AuthUser {
  if (!value || typeof value !== "object") return false;
  const user = value as Record<string, unknown>;

  return (
    typeof user.id === "string" &&
    typeof user.name === "string" &&
    typeof user.email === "string" &&
    isUserRole(user.role)
  );
}

export function getTokenExpiry(accessToken: string): number | null {
  const parts = accessToken.split(".");
  if (parts.length !== 3) return null;

  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      "=",
    );
    const payload: unknown = JSON.parse(atob(padded));

    if (!payload || typeof payload !== "object") return null;
    const exp = (payload as { exp?: unknown }).exp;

    return typeof exp === "number" && Number.isFinite(exp)
      ? exp * 1000
      : null;
  } catch {
    return null;
  }
}

export function isSessionValid(
  session: AuthSession,
  now = Date.now(),
): boolean {
  const expiresAt = getTokenExpiry(session.accessToken);
  return expiresAt !== null && expiresAt > now;
}

export function clearStoredSession(): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    return;
  }
}

export function readStoredSession(): AuthSession | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      clearStoredSession();
      return null;
    }

    const value = parsed as Record<string, unknown>;
    if (
      typeof value.accessToken !== "string" ||
      !isAuthUser(value.user)
    ) {
      clearStoredSession();
      return null;
    }

    const session: AuthSession = {
      accessToken: value.accessToken,
      user: value.user,
    };

    if (!isSessionValid(session)) {
      clearStoredSession();
      return null;
    }

    return session;
  } catch {
    clearStoredSession();
    return null;
  }
}

export function writeStoredSession(session: AuthSession): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({
        accessToken: session.accessToken,
        user: session.user,
      }),
    );
  } catch {
    return;
  }
}

export function notifyUnauthorizedSession(): void {
  if (typeof window === "undefined") return;

  clearStoredSession();
  window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
}
