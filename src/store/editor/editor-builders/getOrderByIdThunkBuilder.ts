import { ActionReducerMapBuilder, PayloadAction } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { orderApiService } from "../../../services/http/order.service";
import { EditorState, GeneratedPageMap, IntendedPage } from "../editor.types";
import { ApiResponse } from "../../../types/api-base";
import { GetOrderByIdResponse } from "../../../types/orders/getOrderById.type";
import { PredictionStatus } from "../../../enums/prediction.enum";

export const getOrderByIdThunk = createAsyncThunk(
  "editor/getOrderByIdThunk",
  async (orderId: string, thunkApi) => {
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
        const intendedPage: IntendedPage = {
          selectedBookImage: page.imageUrl,
          candidateImages: page.candidateImages,
          status: PredictionStatus.SUCCEEDED,
          text: page.text,
        };

        generatedPagesMap[page.pageNumber] = intendedPage;
      });

      state.order = action.payload.data;
      state.generatedPagesMap = generatedPagesMap;
    }
  );
};
