import { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import {
  verifyPaymentAndGetFullStoryThunk,
  verifyPaymentAndGetFullStoryThunkBuilder,
} from "./verifyPaymentAndGetFullStoryThunkBuilder";
import { EditorState } from "../editor.types";
import {
  updateOrderStoryPagesThunkBuilder,
  updateOrderStoryPagesThunk,
} from "./updateOrderStoryPagesThunkBuilder";

export const editorThunkActionsBuilder = (
  builder: ActionReducerMapBuilder<EditorState>
) => {
  verifyPaymentAndGetFullStoryThunkBuilder(builder);
  updateOrderStoryPagesThunkBuilder(builder);
};

export const editorThunkActions = {
  verifyPaymentAndGetFullStoryThunk,
  updateOrderStoryPagesThunk,
};
