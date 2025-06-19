import { useCallback } from "react";
import { useAppDispatch } from "../store";
import { flowsActions } from "../store/flows/flows.actions";
import { ChildProfile } from "../types/child/child.types";

interface GuestFlowState {
  selectedStoryId?: number;
  childProfile?: ChildProfile;
  timestamp: number;
}

type saveStoryCreationStateArgs = {
  selectedStoryId?: number | null;
  childProfile?: ChildProfile;
};

const GUEST_FLOW_KEY = "whimsy_guest_flow_state";
const EXPIRATION_TIME = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

export const useResumableGuestStoryCreation = () => {
  const dispatch = useAppDispatch();

  const getGuestStoryCreationFlow = useCallback((): GuestFlowState | null => {
    try {
      const savedStoryCreationFlowData = localStorage.getItem(GUEST_FLOW_KEY);
      if (!savedStoryCreationFlowData) return null;

      const savedStoryCreationFlow: GuestFlowState = JSON.parse(
        savedStoryCreationFlowData
      );

      if (Date.now() - savedStoryCreationFlow.timestamp > EXPIRATION_TIME) {
        localStorage.removeItem(GUEST_FLOW_KEY);
        return null;
      }

      return savedStoryCreationFlow;
    } catch (error) {
      localStorage.removeItem(GUEST_FLOW_KEY);
      return null;
    }
  }, []);

  const saveState = useCallback(
    (updates: Partial<Omit<GuestFlowState, "timestamp">>) => {
      try {
        const currentState = getGuestStoryCreationFlow() || {
          timestamp: Date.now(),
        };

        const newState: GuestFlowState = {
          ...currentState,
          ...updates,
          timestamp: Date.now(), // Always update timestamp
        };

        localStorage.setItem(GUEST_FLOW_KEY, JSON.stringify(newState));
      } catch (error) {
        console.warn("Failed to save guest flow state:", error);
      }
    },
    [getGuestStoryCreationFlow]
  );

  const clearGuestStoryCreationFlowState = useCallback(() => {
    try {
      localStorage.removeItem(GUEST_FLOW_KEY);
    } catch (error) {
      console.warn("Failed to clear guest flow state:", error);
    }
  }, []);

  const saveStoryCreationState = useCallback(
    (args: saveStoryCreationStateArgs) => {
      const updates: Partial<Omit<GuestFlowState, "timestamp">> = {};
      if (args.selectedStoryId) {
        updates.selectedStoryId = args.selectedStoryId;
      }
      if (args.childProfile) {
        updates.childProfile = args.childProfile;
      }
      saveState(updates);
    },
    [saveState]
  );

  const checkForStoryCreationFlowState = useCallback(() => {
    const state = getGuestStoryCreationFlow();
    if (state && (state.selectedStoryId || state.childProfile)) {
      return {
        selectedStoryId: state.selectedStoryId,
        childProfile: state.childProfile,
        timestamp: state.timestamp,
      };
    }
    return null;
  }, [getGuestStoryCreationFlow]);

  const restoreGuestFlow = useCallback(() => {
    const savedState = checkForStoryCreationFlowState();
    if (savedState) {
      if (savedState.selectedStoryId) {
        dispatch(flowsActions.setSelectedStory(savedState.selectedStoryId));
      }
      if (savedState.childProfile) {
        dispatch(
          flowsActions.setBookCreationChildProfile(savedState.childProfile)
        );
      }
      return savedState;
    }
    return null;
  }, [checkForStoryCreationFlowState]);

  return {
    saveStoryCreationState,
    clearGuestStoryCreationFlowState,
    checkForStoryCreationFlowState,
    restoreGuestFlow,
    getGuestStoryCreationFlow,
  };
};
