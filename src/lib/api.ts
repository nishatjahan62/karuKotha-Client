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

// STEP 1: Get the configured backend URL.
export function getApiBaseUrl(): string {
  if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured");
  }

  return API_BASE_URL.replace(/\/+$/, "");
}

// STEP 2: Send API requests with authentication and proper body handling.
export async function apiFetch<T>(
  endpoint: string,
  options: ApiFetchOptions = {},
): Promise<T> {
  const { token, headers, ...requestInit } = options;
  const requestHeaders = new Headers(headers);

  // STEP 3: Detect FormData so the browser can set its multipart boundary.
  const isFormData =
    typeof FormData !== "undefined" && requestInit.body instanceof FormData;

  // STEP 4: Set JSON content type only for non-FormData requests.
  if (!isFormData && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }

  // STEP 5: Attach the access token when available.
  if (token) {
    requestHeaders.set("Authorization", `Bearer ${token}`);
  }

  // STEP 6: Send the request without using stale cached data.
  const response = await fetch(`${getApiBaseUrl()}${endpoint}`, {
    ...requestInit,
    headers: requestHeaders,
    cache: "no-store",
  });

  // STEP 7: Parse the backend response.
  let result: ApiEnvelope;

  try {
    result = (await response.json()) as ApiEnvelope;
  } catch {
    throw new ApiError(
      response.statusText || "Something went wrong",
      response.status,
    );
  }

  // STEP 8: Handle unsuccessful responses.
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

  // STEP 9: Return the response data.
  return result.data as T;
}