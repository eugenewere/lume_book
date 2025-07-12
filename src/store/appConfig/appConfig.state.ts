import { BookCatalogue } from "../../models/bookCatalogue.model";
import { BookTopicT } from "../../models/bookTopic.model";
import { CountryPricing } from "../../models/countryPricing.model";
import { SupportContact } from "../../types/config/getConfig.type";

export type AppConfigState = {
  bookCatalogue: BookCatalogue[];
  bookTopics?: BookTopicT[];
  categories: string[];
  countryPricing?: CountryPricing;
  supportContact?: SupportContact;
};
