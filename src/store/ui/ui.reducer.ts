import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UIState, Toast } from "./ui.state";

// Initial state
const initialState: UIState = {
  theme: "system", // Default to system preference
  isNavMenuOpen: false,
  isSidebarOpen: false,
  toasts: [],
};

// UI slice
const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<"light" | "dark" | "system">) => {
      state.theme = action.payload;
      // Save to localStorage for persistence
      localStorage.setItem("theme", action.payload);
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

// Export actions
export const {
  setTheme,
  toggleNavMenu,
  closeNavMenu,
  toggleSidebar,
  closeSidebar,
  addToast,
  removeToast,
  clearToasts,
} = uiSlice.actions;

// Export reducer
export default uiSlice.reducer;
