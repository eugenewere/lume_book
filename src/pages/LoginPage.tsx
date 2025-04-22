import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { GoogleIcon, ArrowLeft } from "../components/ui/icons";
import { getBaseURl } from "../utils/api.utils";
import { useSelector } from "react-redux";
import { globalSelectors } from "../store/global/global.selectors";
import { MetaTags } from "../components/seo/MetaTags";
import ManualSignUpForm from "../components/forms/login/ManualSignUpForm";
import OTPVerificationForm from "../components/forms/login/OTPVerificationForm";
import { useDispatch } from "react-redux";
import { VerifyOTPAndLoginResponse } from "../types/auth/verifyOTPAndLogin.type";
import { authApiService } from "../services/http/auth.service";
import { LoggedInUser } from "../models/user.model";
import { authActions } from "../store/auth/auth.actions";
import { ROUTES } from "../constants/app";

export const LoginPage = () => {
  const isLoading = useSelector(globalSelectors.isLoading);
  const dispatch = useDispatch();

  const [showOTPVerification, setShowOTPVerification] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string>("");
  const [userPhone, setUserPhone] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const handleSocialLogin = useCallback(async () => {
    window.location.href = `${getBaseURl()}/auth/google`;
  }, []);

  const handleLoginSuccess = useCallback(
    (userId: string, email: string, phone: string) => {
      setUserId(userId);
      setUserEmail(email);
      setUserPhone(phone);
      setShowOTPVerification(true);
      setError(null);
    },
    []
  );

  const handleVerificationSuccess = useCallback(
    (data: VerifyOTPAndLoginResponse) => {
      const user: LoggedInUser = {
        ...data.user,
        id: data.user.id,
      };

      dispatch(authActions.login(user));
      window.location.href = ROUTES.HOME;
    },
    []
  );

  const handleVerificationError = useCallback((error: unknown) => {
    setError("Invalid verification code. Please try again.");
  }, []);

  const handleResendOTP = useCallback(async () => {
    if (!userEmail && !userPhone) return;

    try {
      const response = await authApiService.login({
        email: userEmail,
        phone: userPhone,
      });

      if (!response.isSucceeded || !response.data) {
        setError("Failed to resend verification code. Please try again.");
      }
    } catch (error) {
      setError("Failed to resend verification code. Please try again.");
    }
  }, [userEmail, userPhone]);

  const handleBackToLogin = useCallback(() => {
    setShowOTPVerification(false);
    setUserId(null);
    setError(null);
  }, []);

  return (
    <>
      <MetaTags
        title="Log in to Whimsy-AI"
        description="Sign in to your Whimsy-AI account to create and manage your personalized children's books with AI-generated images."
        canonicalUrl="/login"
        noIndex={true}
      />

      <div
        className="flex min-h-screen flex-col items-center justify-center bg-black px-4 py-8 sm:px-6"
        lang="en"
      >
        <header>
          <div className="absolute left-4 top-4 z-10 text-white">
            <Link
              to="/"
              className="flex items-center"
              aria-label="Back to homepage"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              <span className="ml-1">Back</span>
            </Link>
          </div>
        </header>

        <main className="w-full max-w-md">
          <div className="rounded-lg bg-white p-4 shadow-lg sm:p-6 md:p-8">
            <h1 className="mb-4 text-center text-xl font-bold text-gray-900 sm:mb-6 sm:text-2xl">
              Continue to Whimsy-AI
            </h1>

            {error && (
              <div
                className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-600"
                role="alert"
              >
                {error}
              </div>
            )}

            {!showOTPVerification ? (
              <>
                <div className="mb-6">
                  <button
                    type="button"
                    className="flex w-full items-center justify-center rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 sm:px-4"
                    onClick={handleSocialLogin}
                    disabled={isLoading}
                    aria-label="Sign in with Google"
                  >
                    <GoogleIcon className="mr-2 h-5 w-5" aria-hidden="true" />
                    Google
                  </button>
                </div>

                <div className="relative mb-5">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="bg-white px-2 text-gray-500">or</span>
                  </div>
                </div>

                <ManualSignUpForm
                  isLoading={isLoading}
                  onLoginSuccess={handleLoginSuccess}
                />
              </>
            ) : (
              <>
                {userId && (
                  <div className="mt-2">
                    <button
                      onClick={handleBackToLogin}
                      className="mb-4 text-sm text-blue-600 hover:text-blue-800"
                    >
                      ← Back to login
                    </button>

                    <OTPVerificationForm
                      userId={userId}
                      isLoading={isLoading}
                      onVerificationSuccess={handleVerificationSuccess}
                      onVerificationError={handleVerificationError}
                      onResendOTP={handleResendOTP}
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default LoginPage;
