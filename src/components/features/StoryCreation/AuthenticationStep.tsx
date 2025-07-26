import React, { useCallback } from "react";
import { useSelector } from "react-redux";
import { Button, Card, CardBody, H2, Paragraph } from "../../ui";
import { flowsActions } from "../../../store/flows/flows.actions";
import { flowsSelectors } from "../../../store/flows/flows.selectors";
import { useResumableGuestStoryCreation } from "../../../hooks/useResumableGuestStoryCreation";
import { useAppDispatch } from "../../../store";
import { BookCreationStepEnum } from "../../../enums/bookCreationFlow.enum";

interface AuthenticationStepProps {
  onLoginRedirect: () => void;
}

export const AuthenticationStep: React.FC<AuthenticationStepProps> = ({
  onLoginRedirect,
}) => {
  const dispatch = useAppDispatch();
  const childProfile = useSelector(flowsSelectors.childProfile);
  const selectedStoryId = useSelector(flowsSelectors.selectedStoryId);
  const { saveStoryCreationState } = useResumableGuestStoryCreation();

  const handleLoginClick = useCallback(() => {
    saveStoryCreationState({
      selectedStoryId,
      childProfile,
    });
    onLoginRedirect();
  }, [childProfile, onLoginRedirect, saveStoryCreationState, selectedStoryId]);

  const handleBackClick = useCallback(() => {
    dispatch(
      flowsActions.setBookCreationFlowStep(BookCreationStepEnum.CHILD_PROFILE)
    );
  }, []);

  return (
    <div className="h-full w-full flex flex-col bg-white dark:bg-gray-800">
      <div className="flex-1 overflow-auto p-6 space-y-6">
        <H2 size="2xl" weight="bold" variant="default" className="mb-4">
          🔐 Almost There! Let's Keep Your Magic Safe
        </H2>

        <div className="mb-6 flex justify-center">
          <div className="h-24 w-24 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
        </div>

        <Card variant="outline">
          <CardBody>
            <Paragraph size="md" variant="muted" className="mb-4">
              To create your child's magical story, we need to:
            </Paragraph>

            <ul className="mb-4 space-y-2 text-gray-600 dark:text-gray-300">
              <li className="flex items-start">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="mr-2 h-5 w-5 flex-shrink-0 text-green-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                ✨ Keep your little one's info safe and secure
              </li>
              <li className="flex items-start">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="mr-2 h-5 w-5 flex-shrink-0 text-green-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                🎨 Create beautiful personalized illustrations
              </li>
              <li className="flex items-start">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="mr-2 h-5 w-5 flex-shrink-0 text-green-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                📚 Save your treasured stories forever
              </li>
            </ul>

            <Paragraph size="md" variant="muted">
              Don't worry! Your story progress is safely saved and waiting for
              you. ✨
            </Paragraph>
          </CardBody>
        </Card>

        <Card
          variant="filled"
          className="bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-900/30"
        >
          <CardBody>
            <Paragraph
              size="sm"
              weight="medium"
              className="mb-2 text-blue-800 dark:text-blue-300"
            >
              🛡️ Why do we need this?
            </Paragraph>
            <Paragraph size="sm" className="text-blue-700 dark:text-blue-400">
              We're super careful with your family's precious memories! Signing
              in keeps everything secure and lets you access your magical books
              anywhere. 🏠📱💻
            </Paragraph>
          </CardBody>
        </Card>
      </div>

      <div className="border-t border-gray-200 p-4 dark:border-gray-700">
        <div className="flex flex-col items-center space-y-4">
          <Button
            onClick={handleLoginClick}
            variant="solid"
            colorScheme="primary"
            size="lg"
            className="w-full max-w-xs"
          >
            🚀 Let's Continue the Magic!
          </Button>

          <Button
            onClick={handleBackClick}
            variant="link"
            colorScheme="primary"
            size="sm"
          >
            ← Go back and edit profile
          </Button>
        </div>
      </div>
    </div>
  );
};
