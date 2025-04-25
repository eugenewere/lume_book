import { ChildProfile } from "../../types/child/child.types";
import { GeneratedStory } from "../../models/generatedStory.model";

export type GenerateStoryRequest = {
  childInfo: ChildProfile;
  bookId: string;
  image: File;
};

export type GenerateStoryResponse = {
  story: GeneratedStory;
};
