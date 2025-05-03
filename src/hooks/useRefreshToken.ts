import { useEffect, useCallback } from "react";
import { useAppDispatch } from "../store";
import { useSelector } from "react-redux";
import { authThunkActions } from "../store/auth/auth-builders/auth.thunk-builder";
import { authSelectors } from "../store/auth/auth.selectors";

export const useRefreshToken = (refreshInterval = 15 * 60 * 1000) => {
  const dispatch = useAppDispatch();
  const isAuthenticated = useSelector(authSelectors.selectIsAuthenticated);

  const refreshToken = useCallback(() => {
    dispatch(authThunkActions.verifySessionThunk());
  }, []);

  useEffect(() => {
    refreshToken();
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;

    const intervalId = setInterval(() => {
      refreshToken();
    }, refreshInterval);

    return () => clearInterval(intervalId);
  }, [isAuthenticated, refreshInterval]);
};
