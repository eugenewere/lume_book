import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./auth/auth.reducer";
import globalReducer from "./global/global.reducer";
import uiReducer from "./ui/ui.reducer";
import flowsReducer from "./flows/flows.reducer";
import appConfigReducer from "./appConfig/appConfig.reducer";
import editorReducer from "./editor/editor.reducer";
import modalsReducer from "./modals/modals.reducer";
import ordersReducer from "./orders/orders.reducer.ts";

const rootReducer = combineReducers({
  auth: authReducer,
  global: globalReducer,
  ui: uiReducer,
  flows: flowsReducer,
  appConfig: appConfigReducer,
  editor: editorReducer,
  modals: modalsReducer,
  orders: ordersReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
