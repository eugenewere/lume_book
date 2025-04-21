import { BookCategoryEnum } from "../enums/server.enum";
import { Gender } from "../types/index.type";

export type BookImage = {
  boy?: string;
  girl?: string;
  default: string;
};

export type BookCatalogue = {
  id: number;
  title: string;
  image: BookImage;
  description: string;
  comingSoon: boolean;
  isBestseller: boolean;
  category: BookCategoryEnum[];
  ageGroup: number[];
  gender: Gender[];
};
