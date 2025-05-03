import { Order } from "../../models/order.model";

export type VerifyPaymentRequest = {
  orderId: string;
};

export type VerifyPaymentResponse = {} & Order;
