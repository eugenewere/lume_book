import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { Button } from "../../ui";
import { loginSchema, type LoginFormValues } from "../../../types/schemas";
import { ControlledInput, ControlledCheckbox } from "../controllers";
import { useCallback } from "react";
import { authApiService } from "../../../services/http/auth.service";
import { ROUTES } from "../../../constants/app.constants";

interface ManualSignUpFormProps {
  isLoading: boolean;
  onLoginSuccess?: (userId: string, email: string, phone: string) => void;
}

export const ManualSignUpForm = ({
  isLoading,
  onLoginSuccess,
}: ManualSignUpFormProps) => {
  const formMethods = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      phone: "",
      termsAccepted: true,
      orderUpdatesConsent: true,
      promotionalConsent: false,
    },
  });

  const onSubmit = useCallback(
    async (data: LoginFormValues) => {
      const loginResponse = await authApiService.login({
        email: data.email as string,
        phone: data.phone as string,
        messageConsentPreferences: {
          promotionalConsent: data.promotionalConsent ?? false,
          orderUpdatesConsent: data.orderUpdatesConsent ?? false,
        },
      });

      if (!loginResponse.isSucceeded || !loginResponse.data) {
        throw new Error("Login failed");
      }

      onLoginSuccess &&
        onLoginSuccess(
          loginResponse.data.userId,
          data.email as string,
          data.phone as string
        );
    },
    [onLoginSuccess]
  );

  return (
    <FormProvider {...formMethods}>
      <form onSubmit={formMethods.handleSubmit(onSubmit)} autoComplete="on">
        <div className="mb-4 grid grid-cols-1 gap-4">
          <ControlledInput
            name="email"
            label="Email Address"
            type="email"
            placeholder="Enter your email address"
            aria-required="true"
            autoComplete="email"
          />
          <ControlledInput
            name="phone"
            label="Phone Number"
            type="tel"
            placeholder="Enter your phone number"
            autoComplete="tel"
          />
        </div>

        <div className="mb-4 space-y-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4">
          <ControlledCheckbox
            name="termsAccepted"
            label={
              <>
                I agree to the{" "}
                <Link
                  to={ROUTES.TERMS_OF_SERVICE}
                  className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  to={ROUTES.PRIVACY_POLICY}
                  className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 underline"
                >
                  Privacy Policy
                </Link>
              </>
            }
          />

          <ControlledCheckbox
            name="orderUpdatesConsent"
            label="I agree to receive text messages about my orders, including shipping updates and customer service."
          />

          <ControlledCheckbox
            name="promotionalConsent"
            label="I agree to receive promotional text messages, including offers and discounts."
          />

          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 ml-6">
            Reply STOP to opt out at any time.
          </p>
        </div>

        <Button
          type="submit"
          variant="solid"
          colorScheme="primary"
          size="lg"
          fullWidth
          isLoading={isLoading}
          className="mb-3 sm:mb-4"
        >
          Continue to Whimsy-AI
        </Button>
      </form>
    </FormProvider>
  );
};

export default ManualSignUpForm;
