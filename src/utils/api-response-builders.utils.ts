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

export function failureApiResponse<T extends ApiServerResponse<T>>(
  error: T | null | undefined
): ApiResponse<T> {
  if (!error) {
    const apiResponse: ApiResponse<T> = {
      isSucceeded: false,
      error: { message: "An unknown error occurred" },
    };
    return apiResponse;
  }

  const apiError: IApiError = {
    message: error.errorMessage || "An error occurred",
  };
  const apiResponse: ApiResponse<T> = {
    isSucceeded: false,
    error: apiError,
    data: error?.data,
  };
  return apiResponse;
}

export function isServerErrorMessageType(
  error: any
): error is ServerErrorMessage {
  return !!(error as ServerErrorMessage).errorMessage;
}
