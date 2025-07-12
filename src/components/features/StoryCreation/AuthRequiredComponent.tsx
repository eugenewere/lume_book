import React, { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Lock } from "lucide-react";
import { Button, Card, CardBody, H2, H3, Paragraph } from "../../ui";
import { ROUTES } from "../../../constants/app.constants";
import { useAppDispatch } from "../../../store";
import { flowsActions } from "../../../store/flows/flows.actions";

interface AuthRequiredComponentProps {
  onBack?: () => void;
  title?: string;
  message?: string;
}

export const AuthRequiredComponent: React.FC<AuthRequiredComponentProps> = ({
  onBack,
  title = "Authentication Required",
  message = "You need to be signed in to generate a personalized story cover. Please sign in to continue.",
}) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleSignIn = useCallback(() => {
    dispatch(flowsActions.resetBookCreation());
    navigate(ROUTES.LOGIN);
  }, [navigate, dispatch]);

  return (
    <div className="p-6 h-full w-full overflow-auto bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="flex items-center mb-6">
        {onBack && (
          <Button
            onClick={onBack}
            variant="ghost"
            size="sm"
            colorScheme="neutral"
            isRound
            leftIcon={<ArrowLeft />}
            className="bg-white/10 hover:bg-white/20 text-white"
            aria-label="Go back"
          >
            Back
          </Button>
        )}
        <H2
          size="2xl"
          weight="bold"
          variant="default"
          className="text-white ml-3"
        >
          {title}
        </H2>
      </div>

      <Card
        variant="filled"
        className="bg-slate-700/20 border-slate-600/30"
        padding="xl"
      >
        <CardBody className="flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-red-500/20 mb-4 flex items-center justify-center">
            <Lock className="h-8 w-8 text-red-500" />
          </div>
          <H3 size="xl" weight="bold" variant="default" className="mb-3">
            Please Sign In
          </H3>
          <Paragraph size="md" variant="muted" className="mb-6 max-w-md">
            {message}
          </Paragraph>
          <div className="flex gap-4">
            <Button
              variant="outline"
              onClick={onBack}
              size="md"
              colorScheme="neutral"
              className="min-w-[120px] border-white/20 text-white hover:bg-white/10"
            >
              Go Back
            </Button>
            <Button
              variant="solid"
              onClick={handleSignIn}
              size="md"
              colorScheme="warning"
              className="min-w-[120px] bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700"
            >
              Sign In
            </Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};
