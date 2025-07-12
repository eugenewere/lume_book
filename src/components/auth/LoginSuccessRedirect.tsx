import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../constants/app.constants";
import { useAppDispatch } from "../../store";
import { authActions } from "../../store/auth/auth.actions";
import { authApiService } from "../../services/http/auth.service";

export const LoginSuccessRedirect = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const handleLoginSuccess = async () => {
      try {
        // Verify the session to get the user data
        const response = await authApiService.verifySession();

        if (response.isSucceeded && response.data) {
          // Update the auth state
          dispatch(authActions.login(response.data));

          // Redirect to home page
          navigate(ROUTES.HOME, { replace: true });
        } else {
          // If verification fails, redirect to login
          navigate(ROUTES.LOGIN, { replace: true });
        }
      } catch (error) {
        // If there's an error, redirect to login
        navigate(ROUTES.LOGIN, { replace: true });
      }
    };

    handleLoginSuccess();
  }, [navigate, dispatch]);

  return null; // This component doesn't render anything
};
