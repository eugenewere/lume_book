import { ActionReducerMapBuilder, PayloadAction } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { orderApiService } from "../../../services/http/order.service";
import { GetOrderByIdResponse } from "../../../types/orders/getOrderById.type";
import { EditorState, GeneratedPageMap } from "../editor.types";
import { ApiResponse } from "../../../types/api-base";
import { GeneratedPage } from "../../../models/order.model";
import { PredictionStatus } from "../../../enums/prediction.enum";
import { isFullStoryGenerationComplete } from "../../../utils/story.utils";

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
      const generatedPagesMap: GeneratedPageMap = {};

      pages.forEach((page) => {
        const intendedPage: GeneratedPage = {
          ...page,
          status: PredictionStatus.SUCCEEDED,
        };

        generatedPagesMap[page.pageNumber] = intendedPage;
      });

      state.order = action.payload.data;
      state.generatedPagesMap = generatedPagesMap;

      const isComplete = isFullStoryGenerationComplete(action.payload.data);
      state.isGenerating = !isComplete;
      state.isGenerationComplete = isComplete;
    }
  );
};
