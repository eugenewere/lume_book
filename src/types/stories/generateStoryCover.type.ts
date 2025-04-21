import { ProfileInfo } from "../../models/childInfo.model";

export type GenerateStoryCoverRequest = {
  storyId: string;
  profileInfo: ProfileInfo;
  image: File;
};

export type GenerateStoryCoverResponse = {
  imageUrls: string[];
  childImageUrl: string;
};
