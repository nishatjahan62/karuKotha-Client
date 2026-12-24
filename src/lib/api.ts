import { notifyUnauthorizedSession } from "@/lib/auth-storage";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

interface ApiEnvelope {
  success?: boolean;
  message?: string;
  error?: string;
  data?: unknown;
}

export interface ApiFetchOptions extends RequestInit {
  token?: string | null;
}

export function getApiBaseUrl(): string {
  if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured");
  }

  return API_BASE_URL.replace(/\/+$/, "");
}

export async function apiFetch<T>(
  endpoint: string,
  options: ApiFetchOptions = {},
): Promise<T> {
  const { token, headers, ...requestInit } = options;
  const requestHeaders = new Headers(headers);

  if (!requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }

  if (token) {
    requestHeaders.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${getApiBaseUrl()}${endpoint}`, {
    ...requestInit,
    headers: requestHeaders,
    // Avoid serving stale product and category data.
    cache: "no-store",
  });

  let result: ApiEnvelope;

  try {
    result = (await response.json()) as ApiEnvelope;
  } catch {
    throw new ApiError(
      response.statusText || "Something went wrong",
      response.status,
    );
  }

  if (!response.ok || result.success === false) {
    if (response.status === 401 && token) {
      notifyUnauthorizedSession();
    }

    throw new ApiError(
      result.error ||
        result.message ||
        (response.status >= 500
          ? "Something went wrong"
          : response.statusText || "Request failed"),
      response.status,
    );
  }

  return result.data as T;
}
