import { RootState } from "../root.reducer";

const storyDetails = (state: RootState) => state.editor.order?.storyDetails;

const profileInfo = (state: RootState) => state.editor.order?.profileInfo;

const order = (state: RootState) => state.editor.order;

const isLoading = (state: RootState) => state.editor.isLoading;

const error = (state: RootState) => state.editor.error;

const isPreviewMode = (state: RootState) =>
  state.editor.order?.storyDetails?.previewMode ?? false;

const generatedPagesMap = (state: RootState) => state.editor.generatedPagesMap;

const coverImage = (state: RootState): string | undefined =>
  state.editor.generatedPagesMap[0]?.selectedBookImage;

const orderId = (state: RootState): string | undefined =>
  state.editor.order?._id;

export const editorSelectors = {
  storyDetails,
  profileInfo,
  order,
  isLoading,
  error,
  isPreviewMode,
  generatedPagesMap,
  coverImage,
  orderId,
};
