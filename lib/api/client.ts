/**
 * API Client - Abstraction layer for backend switching
 *
 * Prototype: Uses Next.js API Routes (/api/*)
 * Production: Can switch to external backend API
 *
 * Environment variables:
 * - NEXT_PUBLIC_API_URL: External backend URL (uses external API when set)
 * - Unset: Uses internal API Routes
 */

// External backend URL (uses internal API Routes if not set)
const EXTERNAL_API_URL = process.env.NEXT_PUBLIC_API_URL;

// Determine API base URL
export const API_BASE_URL = EXTERNAL_API_URL || "";

// Whether using external backend
export const isExternalBackend = !!EXTERNAL_API_URL;

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  body?: unknown;
  headers?: Record<string, string>;
  cache?: RequestCache;
  next?: NextFetchRequestConfig;
  responseType?: "json" | "blob" | "text";
};

type NextFetchRequestConfig = {
  revalidate?: number | false;
  tags?: string[];
};

/**
 * Base function for sending API requests
 * Automatically switches between internal/external API
 */
export async function apiRequest<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, headers = {}, cache, next, responseType = "json" } = options;

  const url = `${API_BASE_URL}${endpoint}`;

  const fetchOptions: RequestInit & { next?: NextFetchRequestConfig } = {
    method,
    headers: {
      ...(responseType === "json" ? { "Content-Type": "application/json" } : {}),
      ...headers,
      // Add auth header when using external backend
      ...(isExternalBackend && process.env.NEXT_PUBLIC_API_KEY
        ? { "X-API-Key": process.env.NEXT_PUBLIC_API_KEY }
        : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    ...(cache ? { cache } : {}),
    ...(next ? { next } : {}),
  };

  const response = await fetch(url, fetchOptions);

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "API Error" }));
    throw new ApiError(response.status, error.message || error.error || "Unknown error");
  }

  if (responseType === "blob") {
    return response.blob() as Promise<T>;
  }
  if (responseType === "text") {
    return response.text() as Promise<T>;
  }

  return response.json();
}

/**
 * API Error class
 */
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * GET request helper
 */
export function apiGet<T>(endpoint: string, options?: Omit<RequestOptions, "method" | "body">) {
  return apiRequest<T>(endpoint, { ...options, method: "GET" });
}

/**
 * POST request helper
 */
export function apiPost<T>(
  endpoint: string,
  body?: unknown,
  options?: Omit<RequestOptions, "method" | "body">
) {
  return apiRequest<T>(endpoint, { ...options, method: "POST", body });
}

/**
 * PUT request helper
 */
export function apiPut<T>(
  endpoint: string,
  body?: unknown,
  options?: Omit<RequestOptions, "method" | "body">
) {
  return apiRequest<T>(endpoint, { ...options, method: "PUT", body });
}

/**
 * DELETE request helper
 */
export function apiDelete<T>(endpoint: string, options?: Omit<RequestOptions, "method" | "body">) {
  return apiRequest<T>(endpoint, { ...options, method: "DELETE" });
}
