import { BookCatalogue } from "../../models/bookCatalogue.model";
import { BookTopicT } from "../../models/bookTopic.model";
import { CountryPricing } from "../../models/countryPricing.model";

export type AppConfigState = {
  bookCatalogue: BookCatalogue[];
  bookTopics?: BookTopicT[];
  categories: string[];
  countryPricing?: CountryPricing;
};
