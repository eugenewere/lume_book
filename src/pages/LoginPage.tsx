import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import {
  GoogleIcon,
  ArrowLeft,
  ShieldCheck,
  CheckIcon,
} from "../components/ui/icons";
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
import { ROUTES } from "../constants/app.constants";
import { LoginRequest } from "../types/auth/login.type";

export const LoginPage = () => {
  const isLoading = useSelector(globalSelectors.isLoading);
  const dispatch = useDispatch();

  const [showOTPVerification, setShowOTPVerification] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string>("");
  const [userPhone, setUserPhone] = useState<string>("");
  const [messageConsentPreferences, setMessageConsentPreferences] = useState<
    LoginRequest["messageConsentPreferences"]
  >({
    promotionalConsent: false,
    orderUpdatesConsent: true,
  });
  const [error, setError] = useState<string | null>(null);

  const handleSocialLogin = useCallback(async () => {
    const redirectUrl = `${window.location.origin}/login-success`;
    window.location.href = `${getBaseURl()}/auth/google?redirect_uri=${encodeURIComponent(
      redirectUrl
    )}`;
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
        messageConsentPreferences,
      });

      if (!response.isSucceeded || !response.data) {
        setError("Failed to resend verification code. Please try again.");
      }
    } catch (_error) {
      setError("Failed to resend verification code. Please try again.");
    }
  }, [userEmail, userPhone, messageConsentPreferences]);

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
        className="flex min-h-screen flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 py-8 sm:px-6"
        lang="en"
      >
        {/* Back Button */}
        <header className="absolute left-4 top-4 z-10">
          <Link
            to="/"
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
            aria-label="Back to homepage"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            <span className="text-sm font-medium">Back to home</span>
          </Link>
        </header>

        {/* Main Content */}
        <main className="w-full max-w-md">
          <Card variant="elevated" shadow="lg" padding="none">
            <CardBody padding="lg">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="mb-4 flex justify-center">
                  <div className="rounded-full bg-primary-100 dark:bg-primary-900 p-3">
                    <CheckIcon
                      className="h-8 w-8 text-primary-600 dark:text-primary-400"
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Welcome to Whimsy-AI
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Create magical stories with AI-powered illustrations
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div
                  className="mb-6 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 text-sm text-red-700 dark:text-red-400"
                  role="alert"
                >
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-red-500" />
                    {error}
                  </div>
                </div>
              )}

              {!showOTPVerification ? (
                <>
                  {/* Social Login */}
                  <div className="mb-6">
                    <Button
                      variant="outline"
                      colorScheme="neutral"
                      fullWidth
                      leftIcon={<GoogleIcon className="h-5 w-5" />}
                      onClick={handleSocialLogin}
                      isLoading={isLoading}
                      aria-label="Sign in with Google"
                      className="justify-center"
                    >
                      Continue with Google
                    </Button>
                  </div>

                  {/* Divider */}
                  <div className="relative mb-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="bg-white dark:bg-gray-800 px-4 text-gray-500 dark:text-gray-400">
                        or continue with email
                      </span>
                    </div>
                  </div>

                  {/* Manual Login Form */}
                  <ManualSignUpForm
                    isLoading={isLoading}
                    onLoginSuccess={handleLoginSuccess}
                  />

                  {/* Trust Indicators */}
                  <div className="mt-8 flex items-center justify-center gap-6 text-xs text-gray-500 dark:text-gray-400">
                    <div className="flex items-center gap-1">
                      <ShieldCheck className="h-3 w-3" />
                      <span>Secure</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckIcon className="h-3 w-3" />
                      <span>Fast</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckIcon className="h-3 w-3" />
                      <span>AI-Powered</span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {userId && (
                    <div className="space-y-6">
                      {/* Back Button */}
                      <Button
                        variant="ghost"
                        colorScheme="neutral"
                        size="sm"
                        leftIcon={<ArrowLeft className="h-4 w-4" />}
                        onClick={handleBackToLogin}
                        className="p-0 h-auto text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400"
                      >
                        Back to login
                      </Button>

                      {/* OTP Header */}
                      <div className="text-center">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          Verify your account
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          We've sent a verification code to your device
                        </p>
                      </div>

                      {/* OTP Form */}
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

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Protected by industry-standard encryption
            </p>
          </div>
        </main>
      </div>
    </>
  );
};

export default LoginPage;
