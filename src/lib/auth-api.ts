
import { apiFetch, getApiBaseUrl } from "@/lib/api";
import type {
  AuthSession,
  AuthUser,
  LoginInput,
  RegisterInput,
} from "@/types/auth";

interface UserResponse {
  user: AuthUser;
}

interface SessionResponse {
  accessToken: string;
  user: AuthUser;
}

export async function registerCustomer(
  input: RegisterInput,
): Promise<AuthSession> {
  const data = await apiFetch<SessionResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(input),
  });

  return {
    accessToken: data.accessToken,
    user: data.user,
  };
}

export async function loginCustomer(
  input: LoginInput,
): Promise<AuthSession> {
  const data = await apiFetch<SessionResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(input),
  });

  return { accessToken: data.accessToken, user: data.user };
}

export async function fetchCurrentUser(
  accessToken: string,
): Promise<AuthUser> {
  const data = await apiFetch<UserResponse>("/auth/me", {
    token: accessToken,
  });

  return data.user;
}

export async function exchangeGoogleAuthCode(
  code: string,
): Promise<AuthSession> {
  const data = await apiFetch<SessionResponse>("/auth/exchange", {
    method: "POST",
    body: JSON.stringify({ code }),
  });

  return { accessToken: data.accessToken, user: data.user };
}

export function getGoogleSignInUrl(): string | null {
  try {
    return `${getApiBaseUrl()}/auth/google`;
  } catch {
    return null;
  }
}
export async function createGoogleLinkTicket(
  token: string,
): Promise<{ ticket: string }> {
  return apiFetch<{ ticket: string }>('/auth/google/link/ticket', {
    method: 'POST',
    token,
  });
}

export function getGoogleLinkUrl(ticket: string): string {
  const url = new URL(`${getApiBaseUrl()}/auth/google/link`);

  url.searchParams.set('ticket', ticket);

  return url.toString();
}