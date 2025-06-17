import { BookCatalogue } from "./bookCatalogue.model";

export type BookTopicT = {
  _id: string;
  description: string;
  category: string;
  title: string;
  displayOrder: number;
  isActive: boolean;
  books: BookCatalogue[];
};
