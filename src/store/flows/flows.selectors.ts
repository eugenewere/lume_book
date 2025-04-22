import { RootState } from "../root.reducer";

const isBookCreationActive = (state: RootState) =>
  state.flows.bookCreation.active;

const selectedStoryInfo = (state: RootState) =>
  state.flows.bookCreation.selectedStoryInfo;

const bookCreationFlowStep = (state: RootState) =>
  state.flows.bookCreation.currentStep;

// Get the entire image metadata object
const uploadedImageMetadata = (state: RootState) =>
  state.flows.bookCreation.uploadedImage;

// For backward compatibility, provide the image source directly
const uploadedImageSrc = (state: RootState) =>
  state.flows.bookCreation.uploadedImage?.src;

// Check if an image has been uploaded
const hasUploadedImage = (state: RootState) =>
  !!state.flows.bookCreation.uploadedImage?.src;

const childProfile = (state: RootState) =>
  state.flows.bookCreation.childProfile;

export const flowsSelectors = {
  isBookCreationActive,
  selectedStoryInfo,
  bookCreationFlowStep,
  uploadedImageMetadata,
  uploadedImageSrc,
  hasUploadedImage,
  childProfile,
};
