import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AuthState } from "./auth.state";
import { LoggedInUser } from "../../models/user.model";
import { authThunkActionsBuilder } from "./auth-builders/auth.thunk-builder";

// const mockLoggedInUser: LoggedInUser = {
//   id: "67f2c1b0996861685520e9d8",
//   appUserId: "68430c9e4a770c06002d48f6",
//   email: "matandamary10@gmail.com",
//   displayName: "Matan Damary",
//   photoUrl: "",
// };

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
