import { ChildProfile } from "../../types/child/child.types";

export type GenerateStoryCoverRequest = {
  storyId: string;
  profileInfo: ChildProfile;
  image: File;
};

export type GenerateStoryCoverResponse = {
  imageUrls: string[];
  childImageUrl: string;
};
