import { appConfigSlice } from "./appConfig.reducer";
import { appConfigThunkActions } from "./appConfig.thunk-builder";

export const appConfigActions = {
  ...appConfigSlice.actions,
  ...appConfigThunkActions,
};
