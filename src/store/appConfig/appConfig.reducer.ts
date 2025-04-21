import { createSlice } from "@reduxjs/toolkit";
import { AppConfigState } from "./appConfig.state";
import { appConfigThunkActionsBuilder } from "./appConfig.thunk-builder";

const initialState: AppConfigState = {
  bookCatalogue: [],
  categories: [],
  pricingTiers: [],
};

export const appConfigSlice = createSlice({
  name: "appConfig",
  initialState,
  reducers: {},
  extraReducers: appConfigThunkActionsBuilder,
});

export default appConfigSlice.reducer;
