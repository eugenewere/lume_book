import { createAsyncThunk } from "@reduxjs/toolkit";
import { storiesApiService } from "../../services/http/stories.service";
import { GeneratePartialStoryWithAvatarRequest } from "../../types/stories/generatePartialStoryWithAvatar.type";
import { editorActions } from "./editor.actions";

export const generatePartialStoryThunk = createAsyncThunk(
  "editor/generatePartialStory",
  async (request: GeneratePartialStoryWithAvatarRequest, { dispatch }) => {
    try {
      const response = await storiesApiService.generatePartialStoryWithAvatar(
        request
      );

      if (response && response.data) {
        dispatch(editorActions.setOrder(response.data.order));
      }

      return response;
    } catch (error) {
      throw error;
    }
  }
);
