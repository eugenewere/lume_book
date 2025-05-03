import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { EditorState } from "./editor.types";
import { editorThunkActionsBuilder } from "./editor-builders/editor.thunk-builder";
import { Order } from "../../models/order.model";
import { PredictionStatus } from "../../enums/prediction.enum";
import { IntendedPage } from "./editor.types";

const initialState: EditorState = {
  generatedPagesMap: {},
  isLoading: false,
  error: null,
};

export const editorSlice = createSlice({
  name: "editor",
  initialState,
  reducers: {
    updateGeneratedPage: (
      state,
      action: PayloadAction<{ pageNumber: number; intendedPage: IntendedPage }>
    ) => {
      state.generatedPagesMap[action.payload.pageNumber] =
        action.payload.intendedPage;
    },
    updateGeneratePagesSelectedImage: (
      state,
      action: PayloadAction<{ pageNumber: number; candidateImageIndex: number }>
    ) => {
      const page = state.generatedPagesMap[action.payload.pageNumber];

      if (!page) return;

      const selectedImage =
        page.candidateImages[action.payload.candidateImageIndex];

      state.generatedPagesMap[action.payload.pageNumber].selectedBookImage =
        selectedImage;
    },
    updatePageStatus: (
      state,
      action: PayloadAction<{ pageNumber: number; status: PredictionStatus }>
    ) => {
      const pageNumber = action.payload.pageNumber;
      const page = state.generatedPagesMap[pageNumber];

      if (!page) return;

      // Update the page status using proper Redux Toolkit immutable update pattern
      state.generatedPagesMap[pageNumber] = {
        ...page,
        status: action.payload.status,
      };
    },
    removePageParagraph: (
      state,
      action: PayloadAction<{ pageNumber: number; paragraphIndex: number }>
    ) => {
      const pageNumber = action.payload.pageNumber;
      const page = state.generatedPagesMap[pageNumber];

      if (!page || !page.text) return;

      state.generatedPagesMap[pageNumber] = {
        ...page,
        text: [
          ...page.text.filter(
            (_, index) => index !== action.payload.paragraphIndex
          ),
        ],
      };
    },
    addPageParagraph: (
      state,
      action: PayloadAction<{ pageNumber: number; paragraphIndex: number }>
    ) => {
      const page = state.generatedPagesMap[action.payload.pageNumber];

      if (!page) return;

      page.text.push("");
      state.generatedPagesMap[action.payload.pageNumber] = page;
    },
    updatePageParagraph: (
      state,
      action: PayloadAction<{
        pageNumber: number;
        paragraphIndex: number;
        text: string;
      }>
    ) => {
      const page = state.generatedPagesMap[action.payload.pageNumber];

      if (!page) return;

      page.text[action.payload.paragraphIndex] = action.payload.text;
      state.generatedPagesMap[action.payload.pageNumber] = page;
    },
    updatePageSelectedBookImage: (
      state,
      action: PayloadAction<{ pageNumber: number; bookImage: string }>
    ) => {
      state.generatedPagesMap[action.payload.pageNumber].selectedBookImage =
        action.payload.bookImage;
    },
    clearState: (state) => {
      state = initialState;
    },
    setOrder: (state, action: PayloadAction<Order>) => {
      state.order = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearOrder: (state) => {
      state = initialState;
    },
  },
  extraReducers: editorThunkActionsBuilder,
});

export default editorSlice.reducer;
