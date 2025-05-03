import { flowsThunkActions } from "./flows-builders/flows.thunk-builder";
import { flowsSlice } from "./flows.reducer";

export const flowsActions = {
  ...flowsSlice.actions,
  ...flowsThunkActions,
};
