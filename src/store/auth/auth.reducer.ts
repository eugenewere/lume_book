import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AuthState } from "./auth.state";
import { LoggedInUser } from "../../models/user.model";
import { authThunkActionsBuilder } from "./auth-builders/auth.thunk-builder";

export const authInitialState: AuthState = {
  isAuthenticated: false,
  user: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState: authInitialState,
  reducers: {
    login: (state, action: PayloadAction<LoggedInUser>) => {
      state.isAuthenticated = true;
      state.user = action.payload;
    },

    updateUser: (state, action: PayloadAction<LoggedInUser>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },

    setIsAuthenticated: (state, action: PayloadAction<boolean>) => {
      state.isAuthenticated = action.payload;
    },
  },
  extraReducers: (builder) => {
    authThunkActionsBuilder(builder);
  },
});

export default authSlice.reducer;
