import { ActionReducerMapBuilder, PayloadAction } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { userApiService } from "../../../services/http/user.service";
import { FlowsState } from "../flows.types";
import { ApiResponse } from "../../../types/api-base";
import {
  UpdateUserChildProfileRequest,
  UpdateUserChildProfileResponse,
} from "../../../types/user/UpdateUserChildProfile.type";

export const updateUserChildProfileThunk = createAsyncThunk(
  "flows/updateUserChildProfileThunk",
  async (request: UpdateUserChildProfileRequest) => {
    const response = await userApiService.updateUserChildProfile(request);
    return response;
  }
);

export const updateUserChildProfileThunkBuilder = (
  builder: ActionReducerMapBuilder<FlowsState>
) => {
  builder.addCase(
    updateUserChildProfileThunk.fulfilled,
    (
      state,
      action: PayloadAction<ApiResponse<UpdateUserChildProfileResponse>>
    ) => {
      if (!action.payload.isSucceeded || !action.payload.data) return;
      state.bookCreation.childProfile = {
        ...state.bookCreation.childProfile,
        ...action.payload.data,
      };
    }
  );
};
