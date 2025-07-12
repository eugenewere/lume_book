import { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { AppConfigState } from "../appConfig.state";
import { configApiService } from "../../../services/http/config.service";
import { DEFAULT_SUPPORT_EMAIL } from "../../../constants/app.constants";

export const initialAppConfigThunk = createAsyncThunk(
  "appConfig/initialAppConfigThunk",
  async (_, thunkApi) => {
    const response = await configApiService.getConfig();
    return response;
  }
);

export const initialAppConfigThunkBuilder = (
  builder: ActionReducerMapBuilder<AppConfigState>
) => {
  builder.addCase(initialAppConfigThunk.fulfilled, (state, action) => {
    if (!action.payload.isSucceeded || !action.payload.data) return;
    state.bookCatalogue = action.payload.data.config.bookCatalogue;
    state.bookTopics = action.payload.data.config.bookTopics;
    state.countryPricing = action.payload.data.config.countryPricing;
    state.heroImages = action.payload.data.config.heroImages || [];

    if (!action.payload.data.config.supportContact) {
      state.supportContact = {
        email: DEFAULT_SUPPORT_EMAIL,
      };
    }

    state.supportContact = action.payload.data.config.supportContact;
  });
};
