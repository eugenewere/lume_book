import { createAsyncThunk } from "@reduxjs/toolkit";
import { storiesApiService } from "../../services/http/stories.service";
import { GeneratePartialStoryWithAvatarRequest } from "../../types/stories/generatePartialStoryWithAvatar.type";
import { editorActions } from "./editor.actions";

export const generatePartialStoryThunk = createAsyncThunk(
  "editor/generatePartialStory",
  async (request: GeneratePartialStoryWithAvatarRequest, { dispatch }) => {
    try {
      dispatch(editorActions.setLoading(true));
      dispatch(editorActions.setError(null));

      const response = await storiesApiService.generatePartialStoryWithAvatar(
        request
      );

      if (response && response.data) {
        dispatch(editorActions.setOrder(response.data.order));
      }

      return response;
    } catch (error) {
      dispatch(
        editorActions.setError(
          error instanceof Error ? error.message : "Failed to generate story"
        )
      );
      throw error;
    } finally {
      dispatch(editorActions.setLoading(false));
    }
  }
);
