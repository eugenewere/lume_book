import { BookCatalogue } from "../../models/bookCatalogue.model";
import { BookTopicT } from "../../models/bookTopic.model";
import { BookCategoryEnum } from "../../enums/server.enum";

export type AppConfigState = {
  bookCatalogue?: BookCatalogue[];
  bookTopics?: BookTopicT[];
  categories: BookCategoryEnum[];
};
