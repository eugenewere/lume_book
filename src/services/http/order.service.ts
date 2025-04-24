import { createManagedAxiosInstance } from "../instances";
import { getBaseURl } from "../../utils/api.utils";
import { buildGeneralApiInstanceConfig } from "../instances";
import { AxiosRequestConfig } from "axios";
import {
  CompleteOrderRequest,
  CompleteOrderResponse,
} from "../../types/orders/completeOrder.type";
import {
  UpdateOrderStoryPagesRequest,
  UpdateOrderStoryPagesResponse,
} from "../../types/orders/updateOrderStoryPages.type";
import { REQUEST_TIMEOUT } from "../../constants/request-timeout.constants";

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

const completeOrder = async (request: CompleteOrderRequest) => {
  const options: AxiosRequestConfig = {
    url: `/orders/completeOrder`,
    method: "post",
    data: request,
    timeout: REQUEST_TIMEOUT,
  };

  const response =
    await orderHttpInstance.managedRequest<CompleteOrderResponse>(options);
  return response;
};

export const orderApiService = {
  completeOrder,
  updateOrderStoryPages,
};
