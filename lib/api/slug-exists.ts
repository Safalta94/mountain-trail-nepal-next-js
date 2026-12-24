import { API_ENDPOINTS } from "./endpoints";

const TIMEOUT = 3000;
// A new page shows within a minute. A deleted page can keep status 200 for an
// hour, but it still shows "Page Not Found".
const MISSING_CACHE_TIME = 60_000;
const FOUND_CACHE_TIME = 60 * 60_000;
const CACHE_LIMIT = 1000;

const cache = new Map<string, { exists: boolean; expires: number }>();

// Returns null for a 404. Any other error is thrown: it doesn't mean the slug
// is missing.
async function fetchOptional<T>(url: string): Promise<T | null> {
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT) });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`API request failed: ${response.status}`);
  return response.json();
}

async function hasItems(url: string) {
  return !!(await fetchOptional<unknown[]>(url))?.length;
}

async function hasService(slug: string) {
  const response = await fetchOptional<{
    data?: { page?: unknown; service?: unknown };
  }>(API_ENDPOINTS.service(slug));

  return !!(response?.data?.page && response.data.service);
}

async function hasDestination(slug: string) {
  const terms = await fetchOptional<{ slug: string }[]>(
    API_ENDPOINTS.destinations,
  );
  return !!terms?.some((term) => term.slug === slug);
}

async function checkSlug(slug: string): Promise<boolean> {
  const checks = [
    hasService(slug),
    hasItems(API_ENDPOINTS.tripIdBySlug(slug)),
    hasDestination(slug),
    hasItems(API_ENDPOINTS.blogIdBySlug(slug)),
  ];

  // Continue as soon as one check finds the slug.
  const found = checks.map(async (check) => {
    if (!(await check)) throw new Error("Not found");
    return true;
  });

  return Promise.any(found).catch(async () => {
    // Throws if a check failed, so a CMS problem never looks like a 404.
    await Promise.all(checks);
    return false;
  });
}

// Used by proxy.ts, where "use cache" has no effect. It must find the same
// slugs as resolveSlug.
export async function slugExists(slug: string): Promise<boolean> {
  const cached = cache.get(slug);
  if (cached && cached.expires > Date.now()) return cached.exists;

  const exists = await checkSlug(slug);

  if (cache.size >= CACHE_LIMIT) cache.clear();
  const cacheTime = exists ? FOUND_CACHE_TIME : MISSING_CACHE_TIME;
  cache.set(slug, { exists, expires: Date.now() + cacheTime });
  return exists;
}
