import { Order } from "../../types/orders/order.type";

export interface OrdersState {
  orders: Order[];
  loading: boolean;
  error: string | null;
}

export const initialOrdersState: OrdersState = {
  orders: [],
  loading: false,
  error: null,
};
