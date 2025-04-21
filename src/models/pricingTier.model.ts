import { PricingTierType } from "../types/index.type";

export type PricingTier = {
  enabled: boolean;
  price: string;
  title: string;
  type: PricingTierType;
  _id: string;
};
