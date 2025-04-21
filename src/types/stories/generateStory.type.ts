import { ProfileInfo } from "../../models/childInfo.model";
import { GeneratedStory } from "../../models/generatedStory.model";

export type GenerateStoryRequest = {
  childInfo: ProfileInfo;
  bookId: string;
  image: File;
};

export type GenerateStoryResponse = {
  story: GeneratedStory;
};
