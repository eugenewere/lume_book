import { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { AuthState } from "../auth.state";
import { authApiService } from "../../../services/http/auth.service";
import { GetUserByTokenResponse } from "../../../types/auth/getUserByToken.type";
import { PayloadAction } from "@reduxjs/toolkit";
import { ApiResponse } from "../../../types/api-base";

export const verifySessionThunk = createAsyncThunk(
  "auth/verifySession",
  async () => {
    const response = await authApiService.verifySession();
    return response;
  }
);

export const verifySessionThunkBuilder = (
  builder: ActionReducerMapBuilder<AuthState>
) => {
  builder.addCase(
    verifySessionThunk.fulfilled,
    (state, action: PayloadAction<ApiResponse<GetUserByTokenResponse>>) => {
      if (!action.payload.isSucceeded || !action.payload.data) return;

      state.user = action.payload.data;
      state.isAuthenticated = true;
    }
  );
};
