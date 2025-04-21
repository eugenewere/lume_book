import { createSlice } from "@reduxjs/toolkit";
import { GlobalState } from "./global.state";

const initialState: GlobalState = {
  loaderCount: 0,
};

export const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers: {
    incrementLoaderCount: (state) => {
      state.loaderCount++;
    },
    decrementLoaderCount: (state) => {
      state.loaderCount--;
    },
  },
});

export const { incrementLoaderCount, decrementLoaderCount } =
  globalSlice.actions;

export default globalSlice.reducer;
