import { AxiosRequestConfig } from "axios";

export type RequestOptions = CustomRequestConfig &
  Pick<AxiosRequestConfig, "headers">;

export type CustomRequestConfig = {
  loaderOptions?: RequestLoaderOptions;
  errorOptions?: RequestErrorOptions;
};

export type RequestLoaderOptions = {
  ignore?: boolean;
};

export type RequestErrorOptions = {
  ignoreDisplayingError?: boolean;
};
