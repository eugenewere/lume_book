import { Order } from "../../types/orders/order.type";

export interface OrdersState {
  orders: Order[];
}

export const initialOrdersState: OrdersState = {
  orders: [],
};
