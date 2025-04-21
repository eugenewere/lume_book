import {
  createManagedAxiosInstance,
  buildGeneralApiInstanceConfig,
} from "../instances";
import { getBaseURl } from "../../utils/api.utils";
import { AxiosRequestConfig } from "axios";
import { REQUEST_TIMEOUT } from "../../constants/request-timeout.constants";

const pdfHttpInstance = createManagedAxiosInstance(
  buildGeneralApiInstanceConfig(getBaseURl())
);

const generateFromSessionId = async (sessionId: string) => {
  const options: AxiosRequestConfig = {
    method: "get",
    url: `/pdf/generateFromSessionId/${sessionId}`,
    timeout: REQUEST_TIMEOUT,
  };

  const response = await pdfHttpInstance.managedRequest<string>(options);
  return response;
};

export const pdfApiService = {
  generateFromSessionId,
};
