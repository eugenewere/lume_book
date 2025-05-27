import { PricingTierType } from "../types/index.type";

export type CountryPricing = {
  countryCode: string;
  currency: string;
  currencySymbol: string;
  pricingTiers: PricingTier[];
};

export type PricingTier = {
  enabled: boolean;
  price: string;
  title: string;
  type: PricingTierType;
  _id: string;
};
