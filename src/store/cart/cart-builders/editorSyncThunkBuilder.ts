import { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { CartState } from "../cart.types";
import { editorActions } from "../../editor/editor.actions";
import { editorSlice } from "../../editor/editor.reducer";

export const editorSyncThunkBuilder = (
  builder: ActionReducerMapBuilder<CartState>
) => {
  // Sync with editor when order is set directly
  builder.addCase(editorSlice.actions.setOrder, (state, action) => {
    state.activeOrder = action.payload;
    state.lastUpdated = new Date().toISOString();
  });

  // Sync with editor when order is loaded
  builder.addCase(
    editorActions.getOrderByIdThunk.fulfilled,
    (state, action) => {
      if (action.payload.isSucceeded && action.payload.data) {
        state.activeOrder = action.payload.data;
        state.lastUpdated = new Date().toISOString();
      }
    }
  );

  // Sync with editor when pre-order is created
  builder.addCase(
    editorActions.createPreOrderThunk.fulfilled,
    (state, action) => {
      if (action.payload.isSucceeded && action.payload.data) {
        state.activeOrder = action.payload.data;
        state.lastUpdated = new Date().toISOString();
      }
    }
  );
};
