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
import {
  createPreOrderThunkBuilder,
  createPreOrderThunk,
} from "./createPreOrderThunkBuilder";
import {
  getOrderByIdThunkBuilder,
  getOrderByIdThunk,
} from "./getOrderByIdThunkBuilder";
export const editorThunkActionsBuilder = (
  builder: ActionReducerMapBuilder<EditorState>
) => {
  createPreOrderThunkBuilder(builder);
  verifyPaymentAndGetFullStoryThunkBuilder(builder);
  updateOrderStoryPagesThunkBuilder(builder);
  getOrderByIdThunkBuilder(builder);
};

export const editorThunkActions = {
  verifyPaymentAndGetFullStoryThunk,
  updateOrderStoryPagesThunk,
  createPreOrderThunk,
  getOrderByIdThunk,
};
