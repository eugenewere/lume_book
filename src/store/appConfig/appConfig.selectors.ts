import { RootState } from "../root.reducer";
import { BookCatalogue } from "../../models/bookCatalogue.model";
import { BookTopicT } from "../../models/bookTopic.model";

const bookCatalogue = (state: RootState): BookCatalogue[] | undefined =>
  state.appConfig.bookCatalogue;
const bookTopics = (state: RootState): BookTopicT[] | undefined =>
  state.appConfig.bookTopics;

export const appConfigSelectors = {
  bookCatalogue,
  bookTopics,
};
