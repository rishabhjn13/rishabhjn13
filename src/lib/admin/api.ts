export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

export async function api<T = unknown>(url: string, method = "GET", body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, {
      method,
      cache: "no-store",
      credentials: "same-origin",
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError("Network error. Check your connection.", 0);
  }

  const json = await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401 && typeof window !== "undefined" && !url.endsWith("/login")) {
      window.location.assign("/admin/login");
    }

    const errField = (json as { error?: unknown; message?: unknown } | null)?.error;
    const msgField = (json as { message?: unknown } | null)?.message;
    const message =
      typeof errField === "object" && errField !== null && "message" in errField
        ? (errField as { message?: unknown }).message
        : errField ?? msgField;

    throw new ApiError(
      typeof message === "string" ? message : `Request failed (${res.status})`,
      res.status
    );
  }

  return json as T;
}

/** Accepts either `[...]` or a wrapper such as `{ data: [...] }`. */
export function unwrapList<T>(json: unknown): T[] {
  if (Array.isArray(json)) return json as T[];
  const obj = (json ?? {}) as Record<string, unknown>;
  for (const key of ["data", "projects", "certificates", "categories", "techStack", "items"]) {
    if (Array.isArray(obj[key])) return obj[key] as T[];
  }
  throw new Error("Unexpected list response from the API");
}

export const errorMessage = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong");
