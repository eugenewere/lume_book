import { RootState } from "../root.reducer";

const isLoading = (state: RootState): boolean => state.global.loaderCount > 0;

export const globalSelectors = {
  isLoading,
};
