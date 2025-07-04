import { Order } from "../../models/order.model";
import { ChildProfile } from "../child/child.types";
import { PricingTierType } from "../index.type";

export type CreatePreOrderRequest = {
  childProfile: ChildProfile;
  storyId: number;
  coverImageUrl: string;
  pricingTierType: PricingTierType;
  requiresPickup?: boolean;
};

export type CreatePreOrderResponse = {} & Order;
