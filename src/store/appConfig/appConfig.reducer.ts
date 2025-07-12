import { createSlice } from "@reduxjs/toolkit";
import { AppConfigState, initialAppConfigState } from "./appConfig.state";
import { appConfigThunkActionsBuilder } from "./appConfig.thunk-builder";

export const appConfigSlice = createSlice({
  name: "appConfig",
  initialState: initialAppConfigState,
  reducers: {},
  extraReducers: appConfigThunkActionsBuilder,
});

export default appConfigSlice.reducer;
