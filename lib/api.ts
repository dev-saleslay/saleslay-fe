/**
 * Returns the base URL for all backend API calls.
 *
 * - In the browser: defaults to empty string (same-origin) unless
 *   NEXT_PUBLIC_API_URL is set, in which case it points to the backend server.
 * - In SSR (server components / server actions): uses NEXT_PUBLIC_API_URL.
 *
 * Usage:
 *   import { apiUrl } from "@/lib/api";
 *   fetch(`${apiUrl()}/api/crm/leads`, { credentials: "include" })
 */
export function apiUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL ?? "";
}

/**
 * Convenience wrapper around fetch that automatically prepends the backend
 * base URL and forwards credentials (cookies) for session authentication.
 */
export async function apiFetch(
  path: string,
  init?: RequestInit,
): Promise<Response> {
  const base = apiUrl();
  return fetch(`${base}${path}`, {
    credentials: "include",
    ...init,
  });
}
