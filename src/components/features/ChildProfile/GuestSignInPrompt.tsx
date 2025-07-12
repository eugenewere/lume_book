import React, { useCallback } from "react";
import { useSelector } from "react-redux";
import { Button, Card, CardBody } from "../../ui";
import { useResumableGuestStoryCreation } from "../../../hooks/useResumableGuestStoryCreation";
import { flowsSelectors } from "../../../store/flows/flows.selectors";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../constants/app.constants";
import { useAppDispatch } from "../../../store";
import { flowsActions } from "../../../store/flows/flows.actions";

interface GuestSignInPromptProps {
  className?: string;
}

export const GuestSignInPrompt: React.FC<GuestSignInPromptProps> = ({
  className = "",
}) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const selectedStoryId = useSelector(flowsSelectors.selectedStoryId);
  const { saveStoryCreationState } = useResumableGuestStoryCreation();

  const handleLoginClick = useCallback(() => {
    if (selectedStoryId) {
      saveStoryCreationState({
        selectedStoryId,
      });
    }

    dispatch(flowsActions.closeBookCreation());
    navigate(ROUTES.LOGIN);
  }, [selectedStoryId, saveStoryCreationState]);

  return (
    <div className={`mb-6 ${className}`}>
      <Card variant="outline">
        <CardBody>
          <div className="text-center space-y-4">
            <p className="text-gray-600 dark:text-gray-300">
              Sign in to save and manage multiple child profiles
            </p>
            <Button
              type="button"
              variant="solid"
              colorScheme="primary"
              onClick={handleLoginClick}
              size="sm"
            >
              Sign In
            </Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};
