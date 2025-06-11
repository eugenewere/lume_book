import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ModalsState, BeforeLeavingWarningModal } from "./modals.types";

const initialState: ModalsState = {
  beforeLeavingWarningModalInfo: {
    isOpen: false,
  },
};

export const modalsSlice = createSlice({
  name: "modals",
  initialState,
  reducers: {
    openBeforeLeavingWarningModal: (
      state,
      action: PayloadAction<Partial<BeforeLeavingWarningModal>>
    ) => {
      state.beforeLeavingWarningModalInfo = {
        ...action.payload,
        isOpen: true,
      };
    },

    closeBeforeLeavingWarningModal: (state) => {
      state.beforeLeavingWarningModalInfo =
        initialState.beforeLeavingWarningModalInfo;
    },
  },
});

export default modalsSlice.reducer;
