import React, { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "../../ui/Button";
import { ROUTES } from "../../../constants/app";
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
  }, []);

  return (
    <div className="p-6 h-full w-full overflow-auto bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="flex items-center mb-6">
        {onBack && (
          <button
            onClick={onBack}
            className="mr-3 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft size={20} className="text-white" />
          </button>
        )}
        <h2 className="text-2xl font-bold text-white">{title}</h2>
      </div>

      <div className="flex flex-col items-center justify-center bg-slate-700/20 rounded-xl p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-red-500/20 mb-4 flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-red-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 15v2m0 0v2m0-2h2m-2 0H9m3-3V4"
            />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-white mb-3">Please Sign In</h3>
        <p className="text-slate-300 mb-6">{message}</p>
        <div className="flex gap-4">
          <Button variant="outline" onClick={onBack} className="min-w-24">
            Go Back
          </Button>
          <Button
            variant="primary"
            onClick={handleSignIn}
            className="min-w-24 bg-gradient-to-r from-amber-500 to-amber-600"
          >
            Sign In
          </Button>
        </div>
      </div>
    </div>
  );
};
