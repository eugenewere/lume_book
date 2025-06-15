import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FlowsState } from "./flows.types";
import { BookCreationStep } from "../../components/features/StoryCreation/StoryCreationFlow";
import { ChildProfile } from "../../types/child/child.types";
import { PricingTier } from "../../models/countryPricing.model";
import { flowsThunkActionsBuilder } from "./flows-builders/flows.thunk-builder";

const initialState: FlowsState = {
  bookCreation: {
    active: false,
    selectedStoryId: null,
  },
};

export const flowsSlice = createSlice({
  name: "flows",
  initialState,
  reducers: {
    startBookCreation: (state) => {
      state.bookCreation.active = true;
    },

    closeBookCreation: (state) => {
      state.bookCreation.active = false;
    },

    setBookCreationFlowStep: (
      state,
      action: PayloadAction<BookCreationStep>
    ) => {
      state.bookCreation.currentStep = action.payload;
    },

    setBookCreationChildProfile: (
      state,
      action: PayloadAction<ChildProfile>
    ) => {
      state.bookCreation.childProfile = {
        ...state.bookCreation.childProfile,
        ...action.payload,
      };
    },

    clearBookCreationChildProfile: (state) => {
      state.bookCreation.childProfile = {
        ...initialState.bookCreation.childProfile,
      };
    },

    clearBookCreationUploadedImage: (state) => {
      state.bookCreation.childProfile = {
        ...state.bookCreation.childProfile,
        originalChildImageUrl: undefined,
      };
    },

    setSelectedStory: (state, action: PayloadAction<number>) => {
      state.bookCreation.selectedStoryId = action.payload;
    },

    clearSelectedStory: (state) => {
      state.bookCreation.selectedStoryId =
        initialState.bookCreation.selectedStoryId;
    },

    setSelectedPricingTier: (state, action: PayloadAction<PricingTier>) => {
      state.bookCreation.selectedPricingTier = action.payload;
    },

    clearSelectedPricingTier: (state) => {
      state.bookCreation.selectedPricingTier = undefined;
    },

    resetBookCreation: (state) => {
      state.bookCreation = initialState.bookCreation;
    },

    setCoverRegenerationInfo: (
      state,
      action: PayloadAction<{ count: number; limit: number }>
    ) => {
      state.bookCreation.coverRegenerationCount = action.payload.count;
      state.bookCreation.coverRegenerationLimit = action.payload.limit;
    },
  },
  extraReducers: flowsThunkActionsBuilder,
});

export default flowsSlice.reducer;
