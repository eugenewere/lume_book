import { RootState } from "../root.reducer";

export const selectChildBookInfo = (state: RootState) =>
  state.editor.childBookInfo;

export const selectSelectedStoryId = (state: RootState) =>
  state.editor.childBookInfo.selectedStoryId;

const storyDetails = (state: RootState) => state.editor.order?.storyDetails;

const profileInfo = (state: RootState) => state.editor.order?.profileInfo;

export const editorSelectors = {
  selectOrder: (state: RootState) => state.editor.order,
  selectIsLoading: (state: RootState) => state.editor.isLoading,
  selectError: (state: RootState) => state.editor.error,
  selectIsPreviewMode: (state: RootState) =>
    state.editor.order?.storyDetails.previewMode ?? false,
  selectChildBookInfo,
  selectSelectedStoryId,
  storyDetails,
  profileInfo,
};
