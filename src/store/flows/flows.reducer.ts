import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FlowsState, UploadedImage } from "./flows.types";
import { BookCatalogue } from "../../models/bookCatalogue.model";
import { BookCreationStep } from "../../components/features/StoryCreation/StoryCreationFlow";
import { ChildProfile } from "../../types/child/child.types";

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

    setBookCreationUploadedImage: (
      state,
      action: PayloadAction<UploadedImage>
    ) => {
      state.bookCreation.uploadedImage = {
        fileName: action.payload.fileName,
        type: action.payload.type,
        size: action.payload.size,
        lastModified: action.payload.lastModified,
        src: action.payload.src,
      };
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
});

export default flowsSlice.reducer;
