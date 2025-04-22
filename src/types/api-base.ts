export type ApiResponse<T> = {
  isSucceeded: boolean;
  data?: T;
  error?: IApiError;
};

export enum ApiErrorSourceEnum {
  API = "API",
  NETWORK = "NETWORK",
  UNKNOWN = "UNKNOWN",
}

export type ServerErrorMessage = {
  errorMessage: string;
};

export type IApiError = {
  message: string;
};

export type ApiServerResponse<T> = {
  data: T;
  status: ServerStatusEnum;
  errorMessage?: string;
};

enum ServerStatusEnum {
  SUCCESS = "success",
  ERROR = "error",
}
