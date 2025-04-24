import { createManagedAxiosInstance } from "../instances";
import { getBaseURl } from "../../utils/api.utils";
import { buildGeneralApiInstanceConfig } from "../instances";
import { AxiosRequestConfig } from "axios";
import { GetConfigResponse } from "../../types/config/getConfig.type";
import {
  ContactUsEmailRequest,
  SendContactUsEmailResponse,
} from "../../types/email/sendContactUsEmail.type";

const emailHttpInstance = createManagedAxiosInstance(
  buildGeneralApiInstanceConfig(getBaseURl())
);

const sendContactUsEmail = async (data: ContactUsEmailRequest) => {
  const options: AxiosRequestConfig = {
    url: "/email/contactUs",
    method: "post",
    data,
  };

  const response =
    await emailHttpInstance.managedRequest<SendContactUsEmailResponse>(options);
  return response;
};

export const emailApiService = {
  sendContactUsEmail,
};
