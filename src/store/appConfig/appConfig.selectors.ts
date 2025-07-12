import { RootState } from "../root.reducer";
import { BookCatalogue } from "../../models/bookCatalogue.model";
import { BookTopicT } from "../../models/bookTopic.model";
import { CountryPricing } from "../../models/countryPricing.model";

const bookCatalogue = (state: RootState): BookCatalogue[] =>
  state.appConfig.bookCatalogue;
const bookTopics = (state: RootState): BookTopicT[] | undefined =>
  state.appConfig.bookTopics;
const countryPricing = (state: RootState): CountryPricing | undefined =>
  state.appConfig.countryPricing;
const heroImages = (state: RootState): string[] => state.appConfig.heroImages;
export const selectSupportContact = (state: RootState) =>
  state.appConfig.supportContact;

export const appConfigSelectors = {
  bookCatalogue,
  bookTopics,
  countryPricing,
  heroImages,
  selectSupportContact,
};
