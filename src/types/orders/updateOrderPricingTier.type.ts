import { PricingTierType } from "../index.type";
import { Order } from "../../models/order.model";

export interface UpdateOrderPricingTierRequest {
  orderId: string;
  priceTierType: PricingTierType;
  requiresPickup?: boolean;
}

export interface UpdateOrderPricingTierResponse {
  data: Order;
}
