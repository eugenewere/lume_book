import { ChildProfile } from "../../types/child/child.types";
import { StoryDetails } from "../../models/order.model";

export type GenerateStoryRequest = {
  childInfo: ChildProfile;
  bookId: string;
  image: File;
};

export type GenerateStoryResponse = {
  story: StoryDetails;
};
