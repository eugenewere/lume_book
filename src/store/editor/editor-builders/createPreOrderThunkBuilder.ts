import { ActionReducerMapBuilder, PayloadAction } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { orderApiService } from "../../../services/http/order.service";
import { EditorState } from "../editor.types";
import { ApiResponse } from "../../../types/api-base";
import {
  CreatePreOrderRequest,
  CreatePreOrderResponse,
} from "../../../types/orders/createPreOrder.type";

export const createPreOrderThunk = createAsyncThunk(
  "editor/createPreOrderThunk",
  async (request: CreatePreOrderRequest, thunkApi) => {
    const response = await orderApiService.createPreOrder(request);
    return response;
  }
);

export const createPreOrderThunkBuilder = (
  builder: ActionReducerMapBuilder<EditorState>
) => {
  builder.addCase(
    createPreOrderThunk.fulfilled,
    (state, action: PayloadAction<ApiResponse<CreatePreOrderResponse>>) => {
      if (!action.payload.isSucceeded || !action.payload.data) return;
      state.order = action.payload.data;
    }
  );
};
