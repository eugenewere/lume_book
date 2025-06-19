import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../store";
import { authSelectors } from "../store/auth/auth.selectors";
import { flowsActions } from "../store/flows/flows.actions";
import { useResumableGuestStoryCreation } from "./useResumableGuestStoryCreation";

/**
 * Hook that handles auto-restoring guest flow state when user becomes authenticated.
 * Automatically checks for saved guest state and restores it to Redux when user logs in.
 *
 * This hook should be used at the app level to ensure guest state is restored
 * immediately after authentication.
 */
export const useGuestFlowRestoration = () => {
  const dispatch = useAppDispatch();
  const isAuthenticated = useSelector(authSelectors.selectIsAuthenticated);
  const { getGuestStoryCreationFlow, clearGuestStoryCreationFlowState } =
    useResumableGuestStoryCreation();

  useEffect(() => {
    if (!isAuthenticated) return;

    const savedStoryCreationFlowState = getGuestStoryCreationFlow();
    if (!savedStoryCreationFlowState) return;

    if (
      savedStoryCreationFlowState.selectedStoryId &&
      savedStoryCreationFlowState.selectedStoryId > 0
    ) {
      dispatch(
        flowsActions.setSelectedStory(
          savedStoryCreationFlowState.selectedStoryId
        )
      );
    }

    if (savedStoryCreationFlowState.childProfile) {
      dispatch(
        flowsActions.setBookCreationChildProfile(
          savedStoryCreationFlowState.childProfile
        )
      );
    }

    dispatch(flowsActions.startBookCreation());
    clearGuestStoryCreationFlowState();
  }, [isAuthenticated]);
};
