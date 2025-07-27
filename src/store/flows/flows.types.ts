import { BookCreationStepEnum } from "../../enums/bookCreationFlow.enum";
import { ChildProfile } from "../../types/child/child.types";
import { PricingTier } from "../../models/countryPricing.model";

export interface FlowsState {
  bookCreation: BookCreationFlowState;
}

export interface BookCreationFlowState {
  active: boolean;
  selectedStoryId: number | null;
  currentStep?: BookCreationStepEnum;
  childProfile?: ChildProfile;
  selectedPricingTier?: PricingTier;
  requiresPickup?: boolean;
}
