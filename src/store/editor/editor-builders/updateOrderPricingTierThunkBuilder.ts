import { ActionReducerMapBuilder, PayloadAction } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { orderApiService } from "../../../services/http/order.service";
import {
  UpdateOrderPricingTierRequest,
  UpdateOrderPricingTierResponse,
} from "../../../types/orders/updateOrderPricingTier.type";
import { EditorState } from "../editor.types";
import { ApiResponse } from "../../../types/api-base";

export const updateOrderPricingTierThunk = createAsyncThunk(
  "editor/updateOrderPricingTierThunk",
  async (request: UpdateOrderPricingTierRequest) => {
    const response = await orderApiService.updateOrderPricingTier(request);
    return response;
  }
);

export const updateOrderPricingTierThunkBuilder = (
  builder: ActionReducerMapBuilder<EditorState>
) => {
  builder
    .addCase(updateOrderPricingTierThunk.pending, (state) => {
      // Could add loading state here if needed
    })
    .addCase(
      updateOrderPricingTierThunk.fulfilled,
      (
        state,
        action: PayloadAction<ApiResponse<UpdateOrderPricingTierResponse>>
      ) => {
        if (action.payload.data) {
          state.order = action.payload.data.data;
        }
      }
    )
    .addCase(updateOrderPricingTierThunk.rejected, (state, action) => {
      // Could add error handling here if needed
      console.error("Failed to update order pricing tier:", action.error);
    });
};
