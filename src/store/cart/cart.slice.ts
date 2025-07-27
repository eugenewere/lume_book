import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartState } from "./cart.types";
import { Order } from "../../models/order.model";
import { cartThunkActionsBuilder } from "./cart.thunk-builder";

const initialState: CartState = {
  activeOrder: null,
  isDrawerVisible: false,
  lastUpdated: null,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setActiveOrder: (state, action: PayloadAction<Order>) => {
      state.activeOrder = action.payload;
      state.lastUpdated = new Date().toISOString();
    },
    clearCart: (state) => {
      state.activeOrder = null;
      state.lastUpdated = null;
      state.isDrawerVisible = false;
    },
    toggleCartDrawer: (state) => {
      state.isDrawerVisible = !state.isDrawerVisible;
    },
  },
  extraReducers: cartThunkActionsBuilder,
});

export const cartActions = cartSlice.actions;
export const cartReducer = cartSlice.reducer;
