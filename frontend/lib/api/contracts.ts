export type ApiMeta = {
  requestId: string | null;
  timestamp: string;
};

export type ApiErrorPayload = {
  code: string;
  message: string;
};

export type ApiSuccessResponse<TData> = {
  success: true;
  data: TData;
  meta: ApiMeta;
};

export type ApiErrorResponse = {
  success: false;
  error: ApiErrorPayload;
  meta: ApiMeta;
};

export type ApiResponse<TData> = ApiSuccessResponse<TData> | ApiErrorResponse;

export function isApiErrorResponse<TData>(
  response: ApiResponse<TData>,
): response is ApiErrorResponse {
  return response.success === false;
}