
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured");
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    // Avoid serving stale product and category data.
    cache: "no-store",
  });

  let result: { success?: boolean; message?: string; data?: unknown };

  try {
    result = await response.json();
  } catch {
    throw new ApiError("Something went wrong", response.status);
  }

  if (!response.ok || !result.success) {
    throw new ApiError(
      result.message || "Something went wrong",
      response.status,
    );
  }

  return result.data as T;
}
