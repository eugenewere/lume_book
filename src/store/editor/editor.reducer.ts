import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { EditorState } from "./editor.types";
import { editorThunkActionsBuilder } from "./editor-builders/editor.thunk-builder";
import { Order } from "../../models/order.model";
import { PredictionStatus } from "../../enums/prediction.enum";
import { GeneratedPage } from "../../models/order.model";

const initialState: EditorState = {
  generatedPagesMap: {},
  error: null,
  isGenerating: false,
  isGenerationComplete: false,
  bookPreviewModalInfo: {
    isOpen: false,
  },
};

export const editorSlice = createSlice({
  name: "editor",
  initialState,
  reducers: {
    updateGeneratedPage: (
      state,
      action: PayloadAction<{
        pageNumber: number;
        intendedPage: GeneratedPage;
      }>
    ) => {
      const { pageNumber, intendedPage } = action.payload;
      state.generatedPagesMap[pageNumber] = intendedPage;

      // Set isGenerating to true when we start receiving pages
      state.isGenerating = true;

      // Set isGenerationComplete to true if this is the last page and generation succeeded
      if (
        intendedPage.isLastPage &&
        intendedPage.status === PredictionStatus.SUCCEEDED
      ) {
        state.isGenerationComplete = true;
      }
    },
    updateGeneratePagesSelectedImage: (
      state,
      action: PayloadAction<{ pageNumber: number; candidateImageIndex: number }>
    ) => {
      const page = state.generatedPagesMap[action.payload.pageNumber];

      if (!page) return;

      const selectedImage =
        page.candidateImages[action.payload.candidateImageIndex];

      state.generatedPagesMap[action.payload.pageNumber].imageUrl =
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
      state.generatedPagesMap[action.payload.pageNumber].imageUrl =
        action.payload.bookImage;
    },
    clearState: (state) => {
      return { ...initialState };
    },
    setOrder: (state, action: PayloadAction<Order>) => {
      state.order = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearOrder: (state) => {
      return { ...initialState };
    },
    setGenerationStatus: (
      state,
      action: PayloadAction<{
        isGenerating: boolean;
        isGenerationComplete: boolean;
      }>
    ) => {
      state.isGenerating = action.payload.isGenerating;
      state.isGenerationComplete = action.payload.isGenerationComplete;
    },

    // Book Preview Modal
    openBookPreviewModal: (state) => {
      state.bookPreviewModalInfo.isOpen = true;
    },
    closeBookPreviewModal: (state) => {
      state.bookPreviewModalInfo.isOpen = false;
    },
  },
  extraReducers: editorThunkActionsBuilder,
});

export default editorSlice.reducer;
