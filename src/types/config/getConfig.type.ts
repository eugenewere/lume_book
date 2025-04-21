import { BookCatalogue } from "../../models/bookCatalogue.model";
import { BookTopicT } from "../../models/bookTopic.model";

export type GetConfigResponse = {
  config: {
    bookCatalogue: BookCatalogue[];
    bookTopics: BookTopicT[];
  };
};
