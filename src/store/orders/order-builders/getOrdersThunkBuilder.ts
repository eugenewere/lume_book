import {orderApiService} from "../../../services/http/order.service.ts";
import {ActionReducerMapBuilder, createAsyncThunk, PayloadAction} from "@reduxjs/toolkit";
import {OrdersState} from "../orders.state.ts";
import {GetUserOrdersResponse} from "../../../types/orders/getUserOrders.type.ts";
import {ApiResponse} from "../../../types/api-base.ts";


export const fetchOrdersData = createAsyncThunk(
    'orders/fetchOrdersData',
    async () => {
      return await orderApiService.getUserOrders()
    }
)

export const getOrdersThunkBuilder = (
    builder: ActionReducerMapBuilder<OrdersState>
) => {
    builder
      .addCase(fetchOrdersData.fulfilled, (state, action: PayloadAction<ApiResponse<GetUserOrdersResponse>>) => {
         if (!action.payload.isSucceeded || !action.payload.data?.length) return;
         state.orders = action.payload.data || [];
      })
}