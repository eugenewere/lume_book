import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../store";
import { authSelectors } from "../store/auth/auth.selectors";
import { flowsSelectors } from "../store/flows/flows.selectors";
import { flowsActions } from "../store/flows/flows.actions";
import { tempProfileStorage } from "../services/tempProfileStorage";

export const useRestoreChildProfile = () => {
  const dispatch = useAppDispatch();
  const isAuthenticated = useSelector(authSelectors.selectIsAuthenticated);
  const childProfile = useSelector(flowsSelectors.childProfile);

  useEffect(() => {
    if (isAuthenticated && !childProfile) {
      const savedTempProfile = tempProfileStorage.getChildProfile();

      if (savedTempProfile) {
        dispatch(flowsActions.setBookCreationChildProfile(savedTempProfile));
        dispatch(flowsActions.startBookCreation());

        tempProfileStorage.clearChildProfile();
      }
    }
  }, [isAuthenticated, childProfile]);
};
