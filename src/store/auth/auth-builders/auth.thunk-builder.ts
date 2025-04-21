import { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { AuthState } from "../auth.state";
import {
  verifySessionThunk,
  verifySessionThunkBuilder,
} from "./verifySessionThunkBuilder";
import { logoutThunk, logoutThunkBuilder } from "./logoutThunkBuilder";

export const authThunkActionsBuilder = (
  builder: ActionReducerMapBuilder<AuthState>
) => {
  verifySessionThunkBuilder(builder);
  logoutThunkBuilder(builder);
};

export const authThunkActions = {
  verifySessionThunk,
  logoutThunk,
};
