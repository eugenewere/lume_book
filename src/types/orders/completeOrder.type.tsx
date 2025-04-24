import { Order } from "../../models/order.model";

export type CompleteOrderRequest = {
  sessionId: string;
};

export type CompleteOrderResponse = {} & Order;
