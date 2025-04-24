import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { EditorState, ChildBookInfo } from "./editor.types";
import { Order } from "../../models/order.model";
import { editorThunkActionsBuilder } from "./editor-builders/editor.thunk-builder";

const initialState: EditorState = {
  order: null,
  isLoading: false,
  error: null,
  childBookInfo: {},
};

export const editorSlice = createSlice({
  name: "editor",
  initialState,
  reducers: {
    setOrder: (state, action: PayloadAction<Order>) => {
      state.order = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setChildBookInfo: (
      state,
      action: PayloadAction<Partial<ChildBookInfo>>
    ) => {
      state.childBookInfo = {
        ...state.childBookInfo,
        ...action.payload,
      };
    },
    clearOrder: (state) => {
      state.order = initialState.order;
      state.isLoading = initialState.isLoading;
      state.error = initialState.error;
      state.childBookInfo = initialState.childBookInfo;
    },
  },
  extraReducers: editorThunkActionsBuilder,
});

export default editorSlice.reducer;
