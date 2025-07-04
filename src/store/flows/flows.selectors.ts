import { RootState } from "../root.reducer";

const isBookCreationActive = (state: RootState) =>
  state.flows.bookCreation.active;

const selectedStoryId = (state: RootState) =>
  state.flows.bookCreation.selectedStoryId;

const bookCreationFlowStep = (state: RootState) =>
  state.flows.bookCreation.currentStep;

const originalChildImageUrl = (state: RootState) =>
  state.flows.bookCreation.childProfile?.originalChildImageUrl;

const childProfile = (state: RootState) =>
  state.flows.bookCreation.childProfile;

const selectedPricingTier = (state: RootState) =>
  state.flows.bookCreation.selectedPricingTier;

const requiresPickup = (state: RootState) =>
  state.flows.bookCreation.requiresPickup;

export const flowsSelectors = {
  isBookCreationActive,
  selectedStoryId,
  bookCreationFlowStep,
  childProfile,
  originalChildImageUrl,
  selectedPricingTier,
  requiresPickup,
};
