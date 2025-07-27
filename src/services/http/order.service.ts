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
import {
  CreatePreOrderRequest,
  CreatePreOrderResponse,
} from "../../types/orders/createPreOrder.type";
import { GetOrderByIdResponse } from "../../types/orders/getOrderById.type";
import {
  UpdateOrderPricingTierRequest,
  UpdateOrderPricingTierResponse,
} from "../../types/orders/updateOrderPricingTier.type";

const orderHttpInstance = createManagedAxiosInstance(
  buildGeneralApiInstanceConfig(getBaseURl())
);

const getOrderById = async (orderId: string) => {
  const options: AxiosRequestConfig = {
    url: `/orders/${orderId}`,
    method: "get",
  };
  const response = await orderHttpInstance.managedRequest<GetOrderByIdResponse>(
    options
  );
  return response;
};

const createPreOrder = async (request: CreatePreOrderRequest) => {
  const options: AxiosRequestConfig = {
    url: `/orders/createPreOrder`,
    method: "post",
    data: request,
  };

  const response =
    await orderHttpInstance.managedRequest<CreatePreOrderResponse>(options);
  return response;
};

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

const updateOrderPricingTier = async (
  request: UpdateOrderPricingTierRequest
) => {
  const options: AxiosRequestConfig = {
    url: `/orders/updatePricingTier`,
    method: "post",
    data: request,
  };

  const response =
    await orderHttpInstance.managedRequest<UpdateOrderPricingTierResponse>(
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
  createPreOrder,
  updateOrderStoryPages,
  updateOrderPricingTier,
  completeOrder,
  getOrderById,
};
