import { Order } from "../../models/order.model";

export interface CartState {
  activeOrder: Order | null;
  isDrawerVisible: boolean;
  lastUpdated: string | null;
}

export interface CartItem {
  orderId: string;
  title: string;
  childName: string;
  deliveryMethod?: "digital" | "printed";
  price?: string;
}
