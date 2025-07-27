import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { EditorState, DeliveryOption } from "./editor.types";
import { editorThunkActionsBuilder } from "./editor-builders/editor.thunk-builder";
import { Order } from "../../models/order.model";
import { PredictionStatus } from "../../enums/prediction.enum";
import { GeneratedSocketPage } from "../../hooks/useSocketImage";
import { StoryBatchProgress } from "../../types/socket/index.type";

const initialState: EditorState = {
  generatedPagesMap: {},
  generationProgress: null,
  bookPreviewModalInfo: {
    isOpen: false,
  },
};

export const editorSlice = createSlice({
  name: "editor",
  initialState,
  reducers: {
    updateCoverGeneratedPage: (
      state,
      action: PayloadAction<{
        pageNumber: number;
        intendedPage: GeneratedSocketPage;
      }>
    ) => {
      const { pageNumber, intendedPage } = action.payload;
      const page = state.generatedPagesMap[pageNumber];
      const candidatesImages = [
        ...(page?.candidateImages || []),
        ...intendedPage.candidateImages,
      ];

      state.generatedPagesMap[pageNumber] = {
        ...intendedPage,
        candidateImages: candidatesImages,
      };
    },
    updateGeneratedPage: (
      state,
      action: PayloadAction<{
        pageNumber: number;
        intendedPage: GeneratedSocketPage;
      }>
    ) => {
      const { pageNumber, intendedPage } = action.payload;
      state.generatedPagesMap[pageNumber] = intendedPage;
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

      state.generatedPagesMap[pageNumber] = {
        ...page,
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
      state.generatedPagesMap = {};
      state.generationProgress = null;
      state.bookPreviewModalInfo = { isOpen: false };
    },
    setOrder: (state, action: PayloadAction<Order>) => {
      state.order = action.payload;
    },
    clearOrder: (state) => {
      state.order = undefined;
      state.generatedPagesMap = {};
      state.generationProgress = null;
      state.selectedDeliveryOption = undefined;
      state.bookPreviewModalInfo = { isOpen: false };
    },
    setGenerationProgress: (
      state,
      action: PayloadAction<StoryBatchProgress | null>
    ) => {
      state.generationProgress = action.payload;
    },

    // Book Preview Modal
    openBookPreviewModal: (state) => {
      state.bookPreviewModalInfo.isOpen = true;
    },
    closeBookPreviewModal: (state) => {
      state.bookPreviewModalInfo.isOpen = false;
    },

    // Delivery Options
    setDeliveryOption: (state, action: PayloadAction<DeliveryOption>) => {
      state.selectedDeliveryOption = action.payload;
    },
    clearDeliveryOption: (state) => {
      state.selectedDeliveryOption = undefined;
    },
  },
  extraReducers: editorThunkActionsBuilder,
});

export default editorSlice.reducer;
