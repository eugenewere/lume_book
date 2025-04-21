import { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { AuthState } from "../auth.state";
import { authApiService } from "../../../services/http/auth.service";
import { authInitialState } from "../auth.reducer";

export const logoutThunk = createAsyncThunk(
  "auth/logoutThunk",
  async (_, thunkApi) => {
    const response = await authApiService.logout();
    return response;
  }
);

export const logoutThunkBuilder = (
  builder: ActionReducerMapBuilder<AuthState>
) => {
  builder.addCase(logoutThunk.fulfilled, (state, action) => {
    if (!action.payload.isSucceeded) return;
    return authInitialState;
  });
};
