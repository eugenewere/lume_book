import { useCallback, useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ControlledInput } from "../controllers";
import { Button } from "../../ui";
import { authApiService } from "../../../services/http/auth.service";

// OTP validation schema
const otpSchema = z.object({
  otp: z
    .string()
    .min(6, "Please enter the complete verification code")
    .max(6, "Verification code should be 6 digits")
    .regex(/^\d+$/, "Verification code must contain only numbers"),
});

export type OTPFormValues = z.infer<typeof otpSchema>;

interface OTPVerificationFormProps {
  userId: string;
  isLoading: boolean;
  onVerificationSuccess?: (data: any) => void;
  onVerificationError?: (error: any) => void;
  onResendOTP?: () => Promise<void>;
}

export const OTPVerificationForm = ({
  userId,
  isLoading,
  onVerificationSuccess,
  onVerificationError,
  onResendOTP,
}: OTPVerificationFormProps) => {
  const [resendDisabled, setResendDisabled] = useState(true);
  const [countdown, setCountdown] = useState(30);

  const formMethods = useForm<OTPFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  useEffect(() => {
    if (countdown > 0 && resendDisabled) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && resendDisabled) {
      setResendDisabled(false);
    }
  }, [countdown, resendDisabled]);

  const handleResendOTP = useCallback(async () => {
    if (onResendOTP) {
      try {
        await onResendOTP();
        setResendDisabled(true);
        setCountdown(30);
      } catch (error) {
        console.error("Error resending OTP:", error);
      }
    }
  }, [onResendOTP]);

  const onSubmit = useCallback(
    async (data: OTPFormValues) => {
      try {
        const response = await authApiService.verifyOTPAndLogin({
          otp: data.otp,
          userId,
        });

        if (response.isSucceeded && response.data) {
          if (onVerificationSuccess) {
            onVerificationSuccess(response.data);
          }
        } else {
          console.error("Verification failed:", response.error);
          onVerificationError && onVerificationError(response.error);
        }
      } catch (error) {
        console.error("Verification error:", error);
        onVerificationError && onVerificationError(error);
      }
    },
    [userId, onVerificationSuccess, onVerificationError]
  );

  // Custom input style for matching the card background
  const inputStyle =
    "border-gray-300 dark:border-gray-700 !bg-white dark:!bg-white text-gray-900 dark:text-gray-900";

  return (
    <FormProvider {...formMethods}>
      <form onSubmit={formMethods.handleSubmit(onSubmit)} autoComplete="on">
        <div className="mb-6">
          <h2 className="mb-2 text-center text-lg font-medium text-gray-900">
            Enter Verification Code
          </h2>
          <p className="mb-4 text-center text-sm text-gray-600">
            We've sent a 6-digit code to your email or phone
          </p>

          <ControlledInput
            name="otp"
            label="Verification Code"
            type="text"
            placeholder="Enter 6-digit code"
            maxLength={6}
            inputMode="numeric"
            className={`${inputStyle} text-center text-xl tracking-widest`}
            aria-required="true"
            autoComplete="one-time-code"
          />
        </div>

        <Button
          type="submit"
          variant="solid"
          colorScheme="primary"
          size="lg"
          fullWidth
          isLoading={isLoading}
          className="mb-4"
        >
          Verify
        </Button>

        <div className="text-center">
          <p className="mb-2 text-sm text-gray-600">Didn't receive the code?</p>
          <Button
            type="button"
            variant="ghost"
            colorScheme="primary"
            size="sm"
            onClick={handleResendOTP}
            disabled={resendDisabled}
            className="text-sm font-medium"
          >
            {resendDisabled
              ? `Resend code in ${countdown}s`
              : "Resend verification code"}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};

export default OTPVerificationForm;
