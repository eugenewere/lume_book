import { Order } from "../../models/order.model";

export type CompleteOrderRequest = {
  orderId: string;
};

export type CompleteOrderResponse = {} & Order;
