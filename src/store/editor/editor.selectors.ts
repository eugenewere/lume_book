import { RootState } from "../root.reducer";

const storyDetails = (state: RootState) => state.editor.order?.storyDetails;

const profileInfo = (state: RootState) => state.editor.order?.profileInfo;

const order = (state: RootState) => state.editor.order;

const isPreviewMode = (state: RootState) =>
  state.editor.order?.storyDetails?.previewMode ?? false;

const generatedPagesMap = (state: RootState) => state.editor.generatedPagesMap;

const coverImage = (state: RootState): string | undefined =>
  state.editor.generatedPagesMap[0]?.imageUrl;

const orderId = (state: RootState): string | undefined =>
  state.editor.order?._id;

const generationProgress = (state: RootState) =>
  state.editor.generationProgress;

const isGenerating = (state: RootState): boolean =>
  state.editor.generationProgress?.status === "generating" || false;

const isGenerationComplete = (state: RootState): boolean =>
  state.editor.generationProgress?.status === "completed" || false;

const isBookPreviewModalOpen = (state: RootState): boolean =>
  state.editor.bookPreviewModalInfo.isOpen;

export const editorSelectors = {
  storyDetails,
  profileInfo,
  order,
  isPreviewMode,
  generatedPagesMap,
  coverImage,
  orderId,
  generationProgress,
  isGenerating,
  isGenerationComplete,
  isBookPreviewModalOpen,
};
