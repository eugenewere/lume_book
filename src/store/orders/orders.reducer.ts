import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import { initialOrdersState } from "./orders.state";
import {fetchOrdersData} from "./order-builders/orders.thunks.ts";
import {GetUserOrdersResponse} from "../../types/orders/getUserOrders.type.ts";

const ordersReducer = createSlice({
  name: "orders",
  initialState: initialOrdersState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchOrdersData.pending, state => {
        state.loading = true;
      })
      .addCase(fetchOrdersData.fulfilled, (state, action: PayloadAction<GetUserOrdersResponse>) => {
        state.orders = action.payload.data?.orders || [];
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchOrdersData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch orders';
      })
  },
});


export default ordersReducer.reducer;
