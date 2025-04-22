import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UIState, Toast } from "./ui.state";

const initialState: UIState = {
  theme: "system",
  isNavMenuOpen: false,
  isSidebarOpen: false,
  toasts: [],
};

export const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<"light" | "dark" | "system">) => {
      state.theme = action.payload;
    },
    toggleNavMenu: (state) => {
      state.isNavMenuOpen = !state.isNavMenuOpen;
    },
    closeNavMenu: (state) => {
      state.isNavMenuOpen = false;
    },
    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
    closeSidebar: (state) => {
      state.isSidebarOpen = false;
    },
    addToast: (state, action: PayloadAction<Omit<Toast, "id">>) => {
      const id = Date.now().toString();
      state.toasts.push({
        id,
        ...action.payload,
      });
    },
    removeToast: (state, action: PayloadAction<string>) => {
      state.toasts = state.toasts.filter(
        (toast) => toast.id !== action.payload
      );
    },
    clearToasts: (state) => {
      state.toasts = [];
    },
  },
});

export default uiSlice.reducer;
