import { AxiosRequestConfig } from "axios";
import { getBaseURl } from "../../utils/api.utils";
import {
  createManagedAxiosInstance,
  buildGeneralApiInstanceConfig,
} from "../instances";
import { ApiResponse } from "../../types/api-base";
import {
  CheckoutSessionResponse,
  CreateCheckoutSessionRequest,
} from "../../types/payment/CheckoutSession.type";
import { RequestOptions } from "../../types/request-options.type";
import {
  VerifyPaymentRequest,
  VerifyPaymentResponse,
} from "../../types/payment/VerifyPayment.type";
import { REQUEST_TIMEOUT } from "../../constants/request-timeout.constants";

const paymentHttpInstance = createManagedAxiosInstance(
  buildGeneralApiInstanceConfig(getBaseURl())
);

const createCheckoutSession = async (
  request: CreateCheckoutSessionRequest,
  requestOptions?: RequestOptions
): Promise<ApiResponse<CheckoutSessionResponse>> => {
  const options: AxiosRequestConfig = {
    method: "post",
    url: "/payments/createCheckoutSession",
    data: {
      ...request,
      amount: request.amount * 100,
    },
    ...requestOptions,
  };

  const response =
    await paymentHttpInstance.managedRequest<CheckoutSessionResponse>(options);
  return response;
};

const verifyPayment = async (
  request: VerifyPaymentRequest,
  requestOptions?: RequestOptions
): Promise<ApiResponse<VerifyPaymentResponse>> => {
  const options: AxiosRequestConfig = {
    method: "post",
    url: `/payments/verify`,
    timeout: REQUEST_TIMEOUT,
    data: { ...request },
    ...requestOptions,
  };

  const response =
    await paymentHttpInstance.managedRequest<VerifyPaymentResponse>(options);
  return response;
};

export const PaymentService = {
  createCheckoutSession,
  verifyPayment,
};
