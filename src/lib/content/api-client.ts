import "server-only";
import { serverEnv } from "@/config/env";

export class ContentConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ContentConfigurationError";
  }
}

/**
 * Fetch JSON from the configured content API.
 *
 * Expected endpoints (see README → "Connecting a CMS or API"):
 *   GET {CONTENT_API_URL}/products   -> Product[]  (or { data: Product[] })
 *   GET {CONTENT_API_URL}/articles   -> Article[]
 *   GET {CONTENT_API_URL}/partners   -> Partner[]
 *
 * Adapt this function (or the normalisers) if your CMS uses a different shape.
 */
export async function fetchCollection(path: string): Promise<unknown[]> {
  const base = serverEnv.contentApiUrl;
  if (!base) {
    throw new ContentConfigurationError("CONTENT_SOURCE is 'api' but CONTENT_API_URL is not set.");
  }

  const res = await fetch(`${base}/${path}`, {
    headers: {
      Accept: "application/json",
      ...(serverEnv.contentApiToken ? { Authorization: `Bearer ${serverEnv.contentApiToken}` } : {}),
    },
    next: { revalidate: serverEnv.contentRevalidateSeconds, tags: [`content:${path}`] },
  });

  if (!res.ok) {
    throw new Error(`Content API request for "${path}" failed with status ${res.status}.`);
  }

  const json: unknown = await res.json();
  if (Array.isArray(json)) return json;
  if (json && typeof json === "object" && Array.isArray((json as { data?: unknown }).data)) {
    return (json as { data: unknown[] }).data;
  }
  throw new Error(`Content API response for "${path}" was not an array.`);
}
