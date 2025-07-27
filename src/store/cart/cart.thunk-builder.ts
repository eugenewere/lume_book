import { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { CartState } from "./cart.types";
import { editorSyncThunkBuilder } from "./cart-builders/editorSyncThunkBuilder";

export const cartThunkActionsBuilder = (
  builder: ActionReducerMapBuilder<CartState>
) => {
  editorSyncThunkBuilder(builder);
};

export const cartThunkActions = {
  // Future cart thunks can be exported here
};
