import {createSlice} from "@reduxjs/toolkit";
import { initialOrdersState } from "./orders.state";
import {editorThunkActionBuilder} from "./order-builders/orders.thunks.ts";

const ordersReducer = createSlice({
  name: "orders",
  initialState: initialOrdersState,
  reducers: {
    clearState: (state) => {
      state.orders = initialOrdersState.orders;
    },
  },
  extraReducers: editorThunkActionBuilder
});


export default ordersReducer.reducer;
