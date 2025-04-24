import { createManagedAxiosInstance } from "../instances";
import { getBaseURl } from "../../utils/api.utils";
import { buildGeneralApiInstanceConfig } from "../instances";
import { AxiosRequestConfig } from "axios";
import {
  UpdateOrderStoryPagesRequest,
  UpdateOrderStoryPagesResponse,
} from "../../types/orders/UpdateOrderStoryPages.type";

const orderHttpInstance = createManagedAxiosInstance(
  buildGeneralApiInstanceConfig(getBaseURl())
);

const updateOrderStoryPages = async (request: UpdateOrderStoryPagesRequest) => {
  const options: AxiosRequestConfig = {
    url: `/orders/updateStoryPages`,
    method: "post",
    data: request,
  };

  const response =
    await orderHttpInstance.managedRequest<UpdateOrderStoryPagesResponse>(
      options
    );
  return response;
};

export const orderApiService = {
  updateOrderStoryPages,
};
