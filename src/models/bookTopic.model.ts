import { BookCategoryEnum } from "../enums/server.enum";
import { BookCatalogue } from "./bookCatalogue.model";

export type BookTopicT = {
  _id: string;
  description: string;
  category: BookCategoryEnum;
  title: string;
  displayOrder: number;
  isActive: boolean;
  books: BookCatalogue[];
};
