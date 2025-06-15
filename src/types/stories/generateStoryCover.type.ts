import { PredictionStatus } from "../../enums/prediction.enum";
import { ChildProfile } from "../../types/child/child.types";

export type GenerateStoryCoverRequest = {
  storyId: string;
  profileInfo: ChildProfile;
};

export type GenerateStoryCoverResponse = {
  profileInfo: ChildProfile;
  status: PredictionStatus;
  regenerationCount: number;
  regenerationLimit: number;
};
