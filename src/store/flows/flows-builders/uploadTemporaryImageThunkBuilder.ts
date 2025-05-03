import { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { uploadApiService } from "../../../services/http/upload.service";
import { FlowsState } from "../flows.types";

export const uploadTemporaryImageThunk = createAsyncThunk(
  "flows/uploadTemporaryImageThunk",
  async (file: File, thunkApi) => {
    const response = await uploadApiService.controlledUploadTempFile(file);
    return response;
  }
);

export const uploadTemporaryImageThunkBuilder = (
  builder: ActionReducerMapBuilder<FlowsState>
) => {
  builder.addCase(uploadTemporaryImageThunk.fulfilled, (state, action) => {
    if (!action.payload.isSucceeded || !action.payload.data) return;
    state.bookCreation.childProfile = {
      ...state.bookCreation.childProfile,
      originalChildImageUrl: action.payload.data.url,
    };
  });
};
