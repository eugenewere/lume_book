import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { GoogleIcon, ArrowLeft } from "../components/ui/icons";
import { Card, CardBody, Button } from "../components/ui";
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
    [dispatch]
  );

  const handleVerificationError = useCallback((_error: unknown) => {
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
    } catch (_error) {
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
          <Card variant="elevated" shadow="lg" padding="none">
            <CardBody padding="lg">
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
                    <Button
                      variant="outline"
                      colorScheme="neutral"
                      fullWidth
                      leftIcon={<GoogleIcon className="h-5 w-5" />}
                      onClick={handleSocialLogin}
                      isLoading={isLoading}
                      aria-label="Sign in with Google"
                      className="justify-center gap-3"
                    >
                      Continue with Google
                    </Button>
                  </div>

                  <div className="relative mb-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="bg-white px-6 py-1 text-gray-400 font-medium tracking-wide">
                        or
                      </span>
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
                      <Button
                        variant="link"
                        colorScheme="primary"
                        size="sm"
                        leftIcon={<ArrowLeft className="h-4 w-4" />}
                        onClick={handleBackToLogin}
                        className="mb-4 p-0"
                      >
                        Back to login
                      </Button>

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
            </CardBody>
          </Card>
        </main>
      </div>
    </>
  );
};

export default LoginPage;
