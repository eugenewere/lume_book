import { BookCatalogue } from "../../models/bookCatalogue.model";
import { BookTopicT } from "../../models/bookTopic.model";
import { CountryPricing } from "../../models/countryPricing.model";

export type GetConfigResponse = {
  config: {
    bookCatalogue: BookCatalogue[];
    bookTopics: BookTopicT[];
    countryPricing: CountryPricing;
    supportContact: SupportContact;
  };
};

export interface SupportContact {
  email: string;
}
