import { BookCreationStep } from "../../components/features/StoryCreation/StoryCreationFlow";
import { ChildProfile } from "../../types/child/child.types";
import { PricingTier } from "../../models/countryPricing.model";

export interface FlowsState {
  bookCreation: BookCreationFlowState;
}

export interface BookCreationFlowState {
  active: boolean;
  selectedStoryId: number | null;
  currentStep?: BookCreationStep;
  childProfile?: ChildProfile;
  selectedPricingTier?: PricingTier;
  coverRegenerationCount?: number;
  coverRegenerationLimit?: number;
}
