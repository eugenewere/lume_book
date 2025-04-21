import { BookCatalogue } from "../../models/bookCatalogue.model";
import { BookTopicT } from "../../models/bookTopic.model";
import { PricingTier } from "../../models/pricingTier.model";

export type GetConfigResponse = {
  config: {
    bookCatalogue: BookCatalogue[];
    bookTopics: BookTopicT[];
    pricingTiers: PricingTier[];
  };
};
