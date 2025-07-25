import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { initialOrdersState, OrdersState } from "./orders.state";
import { Order } from "../../types/orders/order.type";

const ordersReducer = createSlice({
  name: "orders",
  initialState: initialOrdersState,
  reducers: {
    fetchOrdersStart: (state: OrdersState) => {
      state.loading = true;
      state.error = null;
    },
    fetchOrdersSuccess: (state: OrdersState, action: PayloadAction<Order[]>) => {
      state.orders = action.payload;
      state.loading = false;
      state.error = null;
    },
    fetchOrdersFailure: (state: OrdersState, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fetchOrdersStart, fetchOrdersSuccess, fetchOrdersFailure } = ordersReducer.actions;
export default ordersReducer.reducer;
