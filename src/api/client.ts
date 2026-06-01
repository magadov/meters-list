// In dev we go through the Vite proxy (see vite.config.ts). In production we
// talk to the API directly over HTTPS — the host force-redirects HTTP to HTTPS,
// and following that cross-origin redirect breaks non-GET requests (e.g. DELETE).
const API_BASE = import.meta.env.DEV
  ? '/api'
  : 'https://showroom.eis24.me/c300/api/v4/test';

type QueryValue = string | number | Array<string | number>;

function buildUrl(path: string, params?: Record<string, QueryValue>): string {
  const url = new URL(`${API_BASE}${path}`, window.location.origin);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      // Array values are sent as repeated query params (e.g. id__in=a&id__in=b),
      // which is what the API expects — a comma-joined list is rejected.
      if (Array.isArray(value)) {
        value.forEach((item) => url.searchParams.append(key, String(item)));
      } else {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return url.toString();
}

export async function apiGet<T>(
  path: string,
  params?: Record<string, QueryValue>
): Promise<T> {
  const response = await fetch(buildUrl(path, params), {
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}

export async function apiDelete(path: string): Promise<void> {
  const response = await fetch(buildUrl(path), {
    method: 'DELETE',
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
}
