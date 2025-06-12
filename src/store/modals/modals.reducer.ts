import { createSlice } from "@reduxjs/toolkit";
import { ModalsState } from "./modals.types";

const initialState: ModalsState = {
  beforeLeavingWarningModalInfo: {
    isOpen: false,
  },
};

export const modalsSlice = createSlice({
  name: "modals",
  initialState,
  reducers: {},
});

export default modalsSlice.reducer;
