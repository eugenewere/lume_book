import { RootState } from "../root.reducer";
import { BookCatalogue } from "../../models/bookCatalogue.model";
import { BookTopicT } from "../../models/bookTopic.model";
import { PricingTier } from "../../models/pricingTier.model";

const bookCatalogue = (state: RootState): BookCatalogue[] | undefined =>
  state.appConfig.bookCatalogue;
const bookTopics = (state: RootState): BookTopicT[] | undefined =>
  state.appConfig.bookTopics;
const pricingTiers = (state: RootState): PricingTier[] =>
  state.appConfig.pricingTiers;

export const appConfigSelectors = {
  bookCatalogue,
  bookTopics,
  pricingTiers,
};
