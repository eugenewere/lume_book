import { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import {
  verifyPaymentAndGetFullStoryThunk,
  verifyPaymentAndGetFullStoryThunkBuilder,
} from "./verifyPaymentAndGetFullStoryThunkBuilder";
import { EditorState } from "../editor.types";

export const editorThunkActionsBuilder = (
  builder: ActionReducerMapBuilder<EditorState>
) => {
  verifyPaymentAndGetFullStoryThunkBuilder(builder);
};

export const editorThunkActions = {
  verifyPaymentAndGetFullStoryThunk,
};
