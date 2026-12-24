import sanitizeHtml from "sanitize-html";

const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat(
    "del",
    "iframe",
    "img",
    "ins",
  ),
  allowedAttributes: {
    "*": ["class"],
    a: ["href", "target", "rel", "title"],
    iframe: ["src", "title", "width", "height", "allowfullscreen", "loading"],
    img: ["src", "srcset", "sizes", "alt", "title", "width", "height", "loading"],
    ol: ["start", "type", "reversed"],
    td: ["colspan", "rowspan"],
    th: ["colspan", "rowspan", "scope"],
  },
  allowedIframeHostnames: [
    "www.google.com",
    "www.youtube.com",
    "www.youtube-nocookie.com",
    "player.vimeo.com",
  ],
  allowProtocolRelative: false,
};

// Cleans every string in a CMS response. Text without "<" holds no HTML tags,
// so it is returned as it is; that keeps "&" in URLs and titles unchanged.
function sanitizeCmsData<T>(data: T): T {
  if (typeof data === "string") {
    return (data.includes("<") ? sanitizeHtml(data, SANITIZE_OPTIONS) : data) as T;
  }

  if (Array.isArray(data)) return data.map(sanitizeCmsData) as T;

  if (data && typeof data === "object") {
    return Object.fromEntries(
      Object.entries(data).map(([key, value]) => [key, sanitizeCmsData(value)]),
    ) as T;
  }

  return data;
}

type ApiResponse<T> = {
  success: boolean;
  data: T;
};

export async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(
      `API request failed: ${response.status} ${response.statusText} (${url})`,
    );
  }

  return sanitizeCmsData<T>(await response.json());
}

// Tells "WordPress says it doesn't exist" apart from "WordPress didn't answer".
export function isNotFoundError(error: unknown) {
  return (
    error instanceof Error && error.message.startsWith("API request failed: 404")
  );
}

export async function fetchApi<T>(url: string): Promise<T> {
  const payload = await fetchJson<ApiResponse<T>>(url);

  if (!payload.success) {
    throw new Error(`API returned an unsuccessful response (${url})`);
  }

  return payload.data;
}
