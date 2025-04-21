import { Order } from "../../models/order.model";

export type VerifyPaymentRequest = {
  sessionId: string;
};

export type VerifyPaymentResponse = {} & Order;
