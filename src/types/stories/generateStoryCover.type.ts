import { PredictionStatus } from "../../enums/prediction.enum";
import { ChildProfile } from "../../types/child/child.types";

export type GenerationLimitStatus = {
  attemptsUsed: number;
  attemptsRemaining: number;
  totalLimit: number;
  resetTime: string; // ISO date string
  canGenerate: boolean;
};

export type GenerateStoryCoverRequest = {
  storyId: string;
  profileInfo: ChildProfile;
};

export type GenerateStoryCoverResponse = {
  profileInfo: ChildProfile;
  status: PredictionStatus;
  generationLimit: GenerationLimitStatus;
};
