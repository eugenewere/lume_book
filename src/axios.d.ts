import "axios";
import { CustomRequestConfig } from "./types/request-options.type";

declare module "axios" {
  export interface AxiosRequestConfig extends CustomRequestConfig {}
}
