import {
  ApiResponse,
  ApiServerResponse,
  IApiError,
  ServerErrorMessage,
} from "../types/api-base";

export function successfulApiResponse<T extends ApiServerResponse<T>>(
  response: T
): ApiResponse<T> {
  const apiResponse: ApiResponse<T> = {
    data: response.data,
    isSucceeded: true,
  };
  return apiResponse;
}

export function failureApiResponse<T>(
  error: ServerErrorMessage | null = null
): ApiResponse<T> {
  if (!error) {
    const apiResponse: ApiResponse<T> = {
      isSucceeded: false,
    };
    return apiResponse;
  }

  const apiError: IApiError = { code: error.status, message: error.message };
  const apiResponse: ApiResponse<T> = {
    isSucceeded: false,
    error: apiError,
  };
  return apiResponse;
}

export function isServerErrorMessageType(
  error: any
): error is ServerErrorMessage {
  return !!(error as ServerErrorMessage).message;
}
