import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../../ui";
import { loginSchema, type LoginFormValues } from "../../../types/schemas";
import { ControlledInput, ControlledCheckbox } from "../controllers";
import { useCallback } from "react";
import { authApiService } from "../../../services/http/auth.service";

interface ManualSignUpFormProps {
  isLoading: boolean;
  onLoginSuccess?: (userId: string, email: string, phone: string) => void;
}

export const ManualSignUpForm = ({
  isLoading,
  onLoginSuccess,
}: ManualSignUpFormProps) => {
  const navigate = useNavigate();
  const formMethods = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      phone: "",
      termsAccepted: true,
      orderUpdatesConsent: false,
      promotionalConsent: false,
    },
  });

  const onSubmit = useCallback(
    async (data: LoginFormValues) => {
      console.log(data);
      const loginResponse = await authApiService.login({
        email: data.email as string,
        phone: data.phone as string,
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

  // Custom input style for matching the card background
  const inputStyle =
    "border-gray-300 dark:border-gray-700 !bg-white dark:!bg-white text-gray-900 dark:text-gray-900";

  return (
    <FormProvider {...formMethods}>
      <form onSubmit={formMethods.handleSubmit(onSubmit)} autoComplete="on">
        <div className="mb-4 grid grid-cols-1 gap-4">
          <ControlledInput
            name="email"
            label="Email Address"
            type="email"
            placeholder="Enter your email address"
            className={inputStyle}
            aria-required="true"
            autoComplete="email"
          />
          <ControlledInput
            name="phone"
            label="Phone Number"
            type="tel"
            placeholder="Enter your phone number"
            className={inputStyle}
            autoComplete="tel"
          />
        </div>

        <div className="mb-4 space-y-3 border border-gray-200 p-4 rounded-md">
          <ControlledCheckbox
            name="termsAccepted"
            label={
              <>
                I agree to the{" "}
                <Link to="/terms" className="text-blue-600 hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link to="/privacy" className="text-blue-600 hover:underline">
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

          <p className="text-sm text-gray-500 mt-2 ml-6">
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
          Continue
        </Button>
      </form>
    </FormProvider>
  );
};

export default ManualSignUpForm;
