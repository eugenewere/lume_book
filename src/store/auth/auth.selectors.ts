import { RootState } from "../root.reducer";

export const selectIsAuthenticated = (state: RootState) =>
  state.auth.isAuthenticated;
export const selectUser = (state: RootState) => state.auth.user;

export const authSelectors = {
  selectIsAuthenticated,
  selectUser,
};
