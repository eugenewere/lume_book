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
  status: string;
  message: string;
};

export type IApiError = {
  code: string;
  message: string;
};

export type ApiServerResponse<T> = {
  data: T;
  status: ServerStatusEnum;
};

enum ServerStatusEnum {
  SUCCESS = "success",
  ERROR = "error",
}
