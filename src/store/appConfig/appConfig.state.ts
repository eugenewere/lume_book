import { BookCatalogue } from "../../models/bookCatalogue.model";
import { BookTopicT } from "../../models/bookTopic.model";
import { CountryPricing } from "../../models/countryPricing.model";
import { SupportContact } from "../../types/config/getConfig.type";
import { DEFAULT_SUPPORT_EMAIL } from "../../constants/app.constants";

export type AppConfigState = {
  bookCatalogue: BookCatalogue[];
  bookTopics?: BookTopicT[];
  categories: string[];
  countryPricing?: CountryPricing;
  heroImages: string[];
  supportContact: SupportContact;
};

export const initialAppConfigState: AppConfigState = {
  bookCatalogue: [],
  bookTopics: [],
  categories: [],
  countryPricing: undefined,
  heroImages: [],
  supportContact: {
    email: DEFAULT_SUPPORT_EMAIL,
  },
};
