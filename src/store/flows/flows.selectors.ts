import { RootState } from "../root.reducer";

const childImageUrl = (state: RootState) =>
  state.flows.bookCreation.childImageUrl;

const isBookCreationActive = (state: RootState) =>
  state.flows.bookCreation.active;

const selectedStoryInfo = (state: RootState) =>
  state.flows.bookCreation.selectedStoryInfo;

export const flowsSelectors = {
  isBookCreationActive,
  selectedStoryInfo,
  childImageUrl,
};
