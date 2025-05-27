import { BookCatalogue } from "../../models/bookCatalogue.model";
import { BookTopicT } from "../../models/bookTopic.model";
import { BookCategoryEnum } from "../../enums/server.enum";
import { CountryPricing } from "../../models/countryPricing.model";

export type AppConfigState = {
  bookCatalogue: BookCatalogue[];
  bookTopics?: BookTopicT[];
  categories: BookCategoryEnum[];
  countryPricing?: CountryPricing;
};
