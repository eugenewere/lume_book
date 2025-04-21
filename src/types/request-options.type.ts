import { AxiosRequestConfig } from "axios";

export type RequestOptions = CustomRequestConfig &
  Pick<AxiosRequestConfig, "headers">;

export type CustomRequestConfig = {
  loaderOptions?: RequestLoaderOptions;
};

export type RequestLoaderOptions = {
  ignore?: boolean;
};
