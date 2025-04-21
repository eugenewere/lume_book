import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "../root.reducer";

// Base selectors
const selectUI = (state: RootState) => state.ui;

// Derived selectors
export const selectTheme = createSelector([selectUI], (ui) => ui.theme);

export const selectIsNavMenuOpen = createSelector(
  [selectUI],
  (ui) => ui.isNavMenuOpen
);

export const selectIsSidebarOpen = createSelector(
  [selectUI],
  (ui) => ui.isSidebarOpen
);

export const selectToasts = createSelector([selectUI], (ui) => ui.toasts);
