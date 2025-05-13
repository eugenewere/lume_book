import { ApiResponse } from "../../../types/api-base";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { userApiService } from "../../../services/http/user.service";
import { FlowsState } from "../flows.types";
import { ActionReducerMapBuilder, PayloadAction } from "@reduxjs/toolkit";
import {
  SaveUserChildProfileRequest,
  SaveUserChildProfileResponse,
} from "../../../types/user/SaveUserChildProfile.type";

export const createUserChildProfileThunk = createAsyncThunk(
  "flows/createUserChildProfileThunk",
  async (data: SaveUserChildProfileRequest) => {
    const response = await userApiService.controlledSaveUserChildProfile(data);
    return response;
  }
);

export const createUserChildProfileThunkBuilder = (
  builder: ActionReducerMapBuilder<FlowsState>
) => {
  builder.addCase(
    createUserChildProfileThunk.fulfilled,
    (
      state,
      action: PayloadAction<ApiResponse<SaveUserChildProfileResponse>>
    ) => {
      if (!action.payload.isSucceeded || !action.payload.data) return;
      state.bookCreation.childProfile = {
        ...state.bookCreation.childProfile,
        ...action.payload.data,
      };
    }
  );
};
