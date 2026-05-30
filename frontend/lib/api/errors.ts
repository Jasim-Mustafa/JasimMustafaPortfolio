import type { ApiErrorPayload, ApiErrorResponse } from "@/lib/api/contracts";

const UNKNOWN_ERROR: ApiErrorPayload = {
  code: "UNKNOWN_ERROR",
  message: "An unexpected error occurred.",
};

export class ApiClientError extends Error {
  status: number;
  code: string;
  requestId: string | null;

  constructor({
    message,
    code,
    status,
    requestId,
  }: {
    message: string;
    code: string;
    status: number;
    requestId: string | null;
  }) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
    this.requestId = requestId;
  }
}

export function normalizeApiError(
  value: unknown,
  fallbackStatus = 500,
): ApiClientError {
  if (value instanceof ApiClientError) {
    return value;
  }

  if (value instanceof Error) {
    return new ApiClientError({
      message: value.message,
      code: "UNEXPECTED_ERROR",
      status: fallbackStatus,
      requestId: null,
    });
  }

  return new ApiClientError({
    message: UNKNOWN_ERROR.message,
    code: UNKNOWN_ERROR.code,
    status: fallbackStatus,
    requestId: null,
  });
}

export function createApiClientError(
  status: number,
  payload?: Partial<ApiErrorResponse>,
) {
  const error = payload?.error ?? UNKNOWN_ERROR;

  return new ApiClientError({
    message: error.message,
    code: error.code,
    status,
    requestId: payload?.meta?.requestId ?? null,
  });
}