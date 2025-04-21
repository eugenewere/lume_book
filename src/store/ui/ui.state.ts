export interface UIState {
  theme: "light" | "dark" | "system";
  isNavMenuOpen: boolean;
  isSidebarOpen: boolean;
  toasts: Toast[];
}

export interface Toast {
  id: string;
  type: "success" | "error" | "warning" | "info";
  message: string;
  duration?: number;
}
