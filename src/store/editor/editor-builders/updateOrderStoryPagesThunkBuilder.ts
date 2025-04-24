import { ActionReducerMapBuilder, PayloadAction } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { orderApiService } from "../../../services/http/order.service";
import {
  UpdateOrderStoryPagesRequest,
  UpdateOrderStoryPagesResponse,
} from "../../../types/orders/UpdateOrderStoryPages.type";
import { EditorState } from "../editor.types";
import { ApiResponse } from "../../../types/api-base";

export const updateOrderStoryPagesThunk = createAsyncThunk(
  "editor/updateOrderStoryPagesThunk",
  async (request: UpdateOrderStoryPagesRequest, thunkApi) => {
    const response = await orderApiService.updateOrderStoryPages(request);
    return response;
  }
);

export const updateOrderStoryPagesThunkBuilder = (
  builder: ActionReducerMapBuilder<EditorState>
) => {
  builder.addCase(
    updateOrderStoryPagesThunk.fulfilled,
    (
      state,
      action: PayloadAction<ApiResponse<UpdateOrderStoryPagesResponse>>
    ) => {
      if (!action.payload.isSucceeded || !action.payload.data) return;
      state.order = action.payload.data;
    }
  );
};
