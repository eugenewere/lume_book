import { ActionReducerMapBuilder, PayloadAction } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { orderApiService } from "../../../services/http/order.service";
import { GetOrderByIdResponse } from "../../../types/orders/getOrderById.type";
import { EditorState, GeneratedPageMap } from "../editor.types";
import { ApiResponse } from "../../../types/api-base";
import { PredictionStatus } from "../../../enums/prediction.enum";
import {
  isFullStoryGenerationComplete,
  isPreviewModeGenerationComplete,
  formatGeneratedPageToSocketPage,
} from "../../../utils/story.utils";

export const getOrderByIdThunk = createAsyncThunk(
  "editor/getOrderByIdThunk",
  async (orderId: string) => {
    const response = await orderApiService.getOrderById(orderId);
    return response;
  }
);

export const getOrderByIdThunkBuilder = (
  builder: ActionReducerMapBuilder<EditorState>
) => {
  builder.addCase(
    getOrderByIdThunk.fulfilled,
    (state, action: PayloadAction<ApiResponse<GetOrderByIdResponse>>) => {
      if (!action.payload.isSucceeded || !action.payload.data) return;

      const order = action.payload.data;
      const pages = order.storyDetails.pages;
      const totalPageCount = order.storyDetails.totalPageCount;
      const generatedPagesMap: GeneratedPageMap = {};

      pages.forEach((page) => {
        const socketPage = formatGeneratedPageToSocketPage(
          page,
          totalPageCount,
          "Page loaded successfully",
          PredictionStatus.SUCCEEDED
        );

        generatedPagesMap[page.pageNumber] = socketPage;
      });

      state.order = action.payload.data;
      state.generatedPagesMap = generatedPagesMap;

      const isPreviewMode = order.storyDetails.previewMode;
      let isComplete: boolean;

      if (isPreviewMode) {
        isComplete = isPreviewModeGenerationComplete(generatedPagesMap);
      } else {
        isComplete = isFullStoryGenerationComplete(
          generatedPagesMap,
          totalPageCount
        );
      }

      state.generationProgress = {
        type: isPreviewMode ? "partial" : "full",
        status: isComplete ? "completed" : "generating",
        completedPages: Object.keys(generatedPagesMap).length,
        totalPages: totalPageCount,
      };
    }
  );
};
