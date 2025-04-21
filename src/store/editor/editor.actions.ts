import { editorSlice } from "./editor.reducer";
import { editorThunkActions } from "./editor-builders/editor.thunk-builder";

export const editorActions = {
  ...editorSlice.actions,
  ...editorThunkActions,
};
