import axios, { CreateAxiosDefaults } from "axios";
import { ApiServerResponse } from "../types/api-base";
import { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import {
  failureApiResponse,
  successfulApiResponse,
} from "../utils/api-response-builders.utils";
import { ApiResponse } from "../types/api-base";
import { addInterceptors } from "./interceptor";

async function managedRequest<T extends ApiServerResponse<T>>(
  this: AxiosInstance,
  options: AxiosRequestConfig
): Promise<ApiResponse<T>> {
  try {
    const response: AxiosResponse<T> = await this.request<T>({
      ...options,
      withCredentials: true,
    });
    return successfulApiResponse<T>(response.data);
  } catch (error: any) {
    if (error.response) {
      return failureApiResponse<T>(error.response.data);
    } else if (error.request) {
      return failureApiResponse<T>(error.request);
    } else {
      return failureApiResponse<T>(error);
    }
  }
}

type ManagedAxiosInstance = {
  managedRequest<T>(
    this: AxiosInstance,
    options: AxiosRequestConfig
  ): Promise<ApiResponse<T>>;
} & AxiosInstance;

export const createManagedAxiosInstance = (
  config?: CreateAxiosDefaults<any>,
  useInterceptors: boolean = true
): ManagedAxiosInstance => {
  const axiosInstance: AxiosInstance = axios.create(config);

  if (useInterceptors) {
    addInterceptors(axiosInstance);
  }

  const managedAxiosInstance = axiosInstance as ManagedAxiosInstance;
  managedAxiosInstance.managedRequest = managedRequest as ManagedAxiosInstance;
  return managedAxiosInstance;
};

export const buildGeneralApiInstanceConfig = (baseURL: string) => {
  const timeout =
    Number(import.meta.env.VITE_APP_GENERAL_API_TIMEOUT_IN_SECONDS) * 1000;
  const config: CreateAxiosDefaults<any> = {
    baseURL,
    timeout,
    withCredentials: true,
    headers: import.meta.env.DEV
      ? {
          ["ngrok-skip-browser-warning"]: "true",
        }
      : {},
  };

  return config;
};
