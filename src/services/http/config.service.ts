import { createManagedAxiosInstance } from "../instances";
import { getBaseURl } from "../../utils/api.utils";
import { buildGeneralApiInstanceConfig } from "../instances";
import { AxiosRequestConfig } from "axios";
import { GetConfigResponse } from "../../types/config/getConfig.type";

const configHttpInstance = createManagedAxiosInstance(
  buildGeneralApiInstanceConfig(getBaseURl())
);

const getConfig = async () => {
  const options: AxiosRequestConfig = {
    url: "/config",
    method: "get",
  };

  const response = await configHttpInstance.managedRequest<GetConfigResponse>(
    options
  );
  return response;
};

export const configApiService = {
  getConfig,
};
