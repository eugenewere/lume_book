import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FlowsState, UploadedImage } from "./flows.types";
import { BookCatalogue } from "../../models/bookCatalogue.model";
import { BookCreationStep } from "../../components/features/StoryCreation/StoryCreationFlow";
import { ChildProfile } from "../../types/child/child.types";
import { flowsThunkActionsBuilder } from "./flows-builders/flows.thunk-builder";

const initialState: FlowsState = {
  bookCreation: {
    active: false,
    selectedStoryInfo: null,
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
      state.bookCreation.childProfile = action.payload;
    },

    clearBookCreationUploadedImage: (state) => {
      state.bookCreation.uploadedImage =
        initialState.bookCreation.uploadedImage;
    },

    setSelectedStory: (
      state,
      action: PayloadAction<Pick<BookCatalogue, "id">>
    ) => {
      state.bookCreation.selectedStoryInfo = action.payload;
    },

    resetBookCreation: (state) => {
      state.bookCreation = initialState.bookCreation;
    },
  },
  extraReducers: flowsThunkActionsBuilder,
});

export default flowsSlice.reducer;
