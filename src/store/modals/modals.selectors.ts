import { RootState } from "../root.reducer";

const beforeLeavingWarningModalInfo = (state: RootState) =>
  state.modals.beforeLeavingWarningModalInfo;

export const modalsSelectors = {
  beforeLeavingWarningModalInfo,
};
