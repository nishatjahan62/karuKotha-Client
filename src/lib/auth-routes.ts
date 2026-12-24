import { ROLE_HOME_PATH, type UserRole } from "@/types/auth";

export function getSafeRedirectPath(
  nextPath: string | null | undefined,
): string | null {
  if (!nextPath) return null;

  const trimmed = nextPath.trim();
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("/\\")
  ) {
    return null;
  }

  try {
    const url = new URL(trimmed, "http://localhost");
    if (url.origin !== "http://localhost") return null;
    if (
      url.pathname === "/login" ||
      url.pathname === "/register" ||
      url.pathname.startsWith("/auth/")
    ) {
      return null;
    }

    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return null;
  }
}

export function resolvePostLoginPath(
  nextPath: string | null | undefined,
  role: UserRole,
): string {
  return getSafeRedirectPath(nextPath) ?? ROLE_HOME_PATH[role];
}
