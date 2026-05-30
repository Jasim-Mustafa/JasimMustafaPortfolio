import { frontendEnv } from "@/lib/config/env";
import type { ApiResponse, ApiSuccessResponse } from "@/lib/api/contracts";
import { createApiClientError, normalizeApiError } from "@/lib/api/errors";

type RequestOptions = Omit<RequestInit, "body"> & {
  body?: BodyInit | object;
  query?: Record<string, string | number | boolean | null | undefined>;
};

function buildUrl(path: string, query?: RequestOptions["query"]) {
  const baseUrl = frontendEnv.apiBaseUrl.endsWith("/")
    ? frontendEnv.apiBaseUrl.slice(0, -1)
    : frontendEnv.apiBaseUrl;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${baseUrl}${normalizedPath}`);

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value === undefined || value === null || value === "") {
        return;
      }

      url.searchParams.set(key, String(value));
    });
  }

  return url.toString();
}

async function parseJson<TData>(response: Response) {
  const payload = (await response.json()) as ApiResponse<TData>;

  if (!response.ok || payload.success === false) {
    throw createApiClientError(response.status, payload as ApiResponse<TData> & never);
  }

  return payload as ApiSuccessResponse<TData>;
}

async function request<TData>(path: string, options: RequestOptions = {}) {
  const { body, headers, query, ...rest } = options;

  try {
    const response = await fetch(buildUrl(path, query), {
      ...rest,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      body:
        body && typeof body === "object" && !(body instanceof FormData)
          ? JSON.stringify(body)
          : (body as BodyInit | null | undefined),
    });

    return await parseJson<TData>(response);
  } catch (error) {
    throw normalizeApiError(error);
  }
}

export const apiClient = {
  get: <TData>(path: string, options?: Omit<RequestOptions, "method">) =>
    request<TData>(path, { ...options, method: "GET" }),
  post: <TData>(path: string, options?: Omit<RequestOptions, "method">) =>
    request<TData>(path, { ...options, method: "POST" }),
};