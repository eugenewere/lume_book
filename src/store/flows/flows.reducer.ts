import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FlowsState } from "./flows.types";
import { ChildProfile } from "../../types/child/child.types";
import { BookCatalogue } from "../../models/bookCatalogue.model";

const initialState: FlowsState = {
  bookCreation: {
    active: false,
    // childProfile: null,
    // generatedChildImage: null,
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

    // setChildProfile: (state, action: PayloadAction<ChildProfile>) => {
    //   state.bookCreation.childProfile = action.payload;
    // },

    // setGeneratedChildImage: (
    //   state,
    //   action: PayloadAction<{
    //     imageUrl: string;
    //     childImageUrl: string;
    //   }>
    // ) => {
    //   if (action.payload.childImageUrl) {
    //     state.bookCreation.childImageUrl = action.payload.childImageUrl;
    //   }
    //   state.bookCreation.generatedChildImage = action.payload.imageUrl;
    // },

    setSelectedStory: (
      state,
      action: PayloadAction<Partial<BookCatalogue>>
    ) => {
      state.bookCreation.selectedStoryInfo = action.payload;
    },

    resetBookCreation: (state) => {
      state.bookCreation = initialState.bookCreation;
    },
  },
});

export default flowsSlice.reducer;
