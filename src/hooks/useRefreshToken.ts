import { useEffect, useCallback } from "react";
import { useAppDispatch } from "../store";
import { useSelector } from "react-redux";
import { authThunkActions } from "../store/auth/auth-builders/auth.thunk-builder";
import { authSelectors } from "../store/auth/auth.selectors";

export const useRefreshToken = (refreshInterval = 5 * 60 * 1000) => {
  const dispatch = useAppDispatch();
  const isAuthenticated = useSelector(authSelectors.selectIsAuthenticated);

  // Function to verify the current session
  const refreshToken = useCallback(() => {
    dispatch(authThunkActions.verifySessionThunk());
  }, [dispatch]);

  // Verify session on component mount
  useEffect(() => {
    refreshToken();
  }, []);

  // Set up periodic refresh if authenticated
  useEffect(() => {
    if (!isAuthenticated) return;

    const intervalId = setInterval(() => {
      refreshToken();
    }, refreshInterval);

    // Clear interval on unmount
    return () => clearInterval(intervalId);
  }, [isAuthenticated, refreshInterval, refreshToken]);
};
