import React, { useState, useCallback, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Download,
  Package,
  ArrowLeft,
  Check,
  Clock,
  Shield,
  Truck,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import { editorSelectors } from "../store/editor/editor.selectors";
import { appConfigSelectors } from "../store/appConfig/appConfig.selectors";
import { useAppDispatch } from "../store";
import { editorActions } from "../store/editor/editor.actions";
import { MetaTags } from "../components/seo/MetaTags";
import {
  Card,
  CardBody,
  Button,
  H1,
  H2,
  H3,
  Paragraph,
  PriceTag,
  Badge,
} from "../components/ui";
import { DeliveryOptions } from "../components/features/StoryCreation/ChoosingPricingTier/DeliveryOptions";
import { PaymentService } from "../services/http/payment.service";
import { CreateCheckoutSessionRequest } from "../types/payment/CheckoutSession.type";
import { cn } from "../utils/cn";
import { ROUTES } from "../constants/app.constants";

type DeliveryMethod = "digital" | "printed";

export const DeliverySelectionPage: React.FC = () => {
  const order = useSelector(editorSelectors.order);
  const selectedDeliveryOption = useSelector(
    editorSelectors.selectedDeliveryOption
  );
  const countryPricing = useSelector(appConfigSelectors.countryPricing);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("orderId");

  const [selectedDeliveryMethod, setSelectedDeliveryMethod] =
    useState<DeliveryMethod | null>(null);
  const [requiresPickup, setRequiresPickup] = useState<boolean | undefined>(
    undefined
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isRecoveringOrder, setIsRecoveringOrder] = useState(false);
  const [orderRecoveryError, setOrderRecoveryError] = useState<string | null>(
    null
  );

  // Initialize with previously selected options
  useEffect(() => {
    if (selectedDeliveryOption) {
      setSelectedDeliveryMethod(selectedDeliveryOption.deliveryMethod);
      setRequiresPickup(selectedDeliveryOption.requiresPickup);
    }
  }, [selectedDeliveryOption]);

  // Recover order if not found in Redux but orderId is present
  useEffect(() => {
    const recoverOrder = async () => {
      if (!order && orderId && !isRecoveringOrder) {
        setIsRecoveringOrder(true);
        setOrderRecoveryError(null);

        try {
          const resultAction = await dispatch(
            editorActions.getOrderByIdThunk(orderId)
          );

          if (editorActions.getOrderByIdThunk.rejected.match(resultAction)) {
            setOrderRecoveryError("Failed to load order. Please try again.");
          }
        } catch (error) {
          console.error("Error recovering order:", error);
          setOrderRecoveryError("Failed to load order. Please try again.");
        } finally {
          setIsRecoveringOrder(false);
        }
      }
    };

    recoverOrder();
  }, [order, orderId, isRecoveringOrder, dispatch]);

  // Get pricing tiers with proper error handling
  const digitalTier = countryPricing?.pricingTiers?.find(
    (tier) => tier.type === "digital" && tier.enabled
  );
  const printedTier = countryPricing?.pricingTiers?.find(
    (tier) => tier.type === "printed" && tier.enabled
  );

  // Use actual pricing data when available

  // Calculate savings for pickup
  const pickupSavings =
    printedTier?.pickupPrice && printedTier?.price
      ? (
          parseFloat(printedTier.price) - parseFloat(printedTier.pickupPrice)
        ).toFixed(2)
      : "5.00";

  const handleDeliveryMethodChange = useCallback(
    async (method: DeliveryMethod) => {
      setSelectedDeliveryMethod(method);
      if (method === "digital") {
        setRequiresPickup(undefined);
      } else {
        setRequiresPickup(false); // Default to delivery
      }

      // Update the order's priceTierType in the database
      if (order?._id) {
        try {
          await dispatch(
            editorActions.updateOrderPricingTierThunk({
              orderId: order._id,
              priceTierType: method,
              requiresPickup: method === "digital" ? false : false, // Default to false for printed (delivery)
            })
          );
        } catch (error) {
          console.error("Failed to update order pricing tier:", error);
        }
      }
    },
    [order, dispatch]
  );

  const handleProceedToCheckout = useCallback(async () => {
    if (!order?._id || !selectedDeliveryMethod) return;

    setIsLoading(true);

    try {
      dispatch(
        editorActions.setDeliveryOption({
          deliveryMethod: selectedDeliveryMethod,
          requiresPickup:
            selectedDeliveryMethod === "printed" ? requiresPickup : undefined,
        })
      );

      const checkoutData: CreateCheckoutSessionRequest = {
        orderId: order._id,
        bookTitle: order.storyDetails.title || "Adventure Book",
        deliveryMethod: selectedDeliveryMethod,
        requiresPickup:
          selectedDeliveryMethod === "printed" ? requiresPickup : undefined,
      };

      console.log("checkoutData", checkoutData);

      const response = await PaymentService.createCheckoutSession(checkoutData);

      console.log("response", response);

      // if (!response.isSucceeded || !response.data) {
      //   throw new Error("Failed to create checkout session");
      // }

      // window.location.href = response.data.url;
    } catch (error) {
      console.error("Checkout error:", error);
    } finally {
      setIsLoading(false);
    }
  }, [order, selectedDeliveryMethod, requiresPickup, dispatch]);

  const handleGoBack = useCallback(() => {
    if (orderId) {
      navigate(`${ROUTES.EDITOR_PREVIEW}/${orderId}`);
    } else {
      navigate(-1);
    }
  }, [navigate, orderId]);

  const getSelectedPrice = () => {
    if (selectedDeliveryMethod === "digital") {
      return digitalTier?.price;
    }
    if (selectedDeliveryMethod === "printed") {
      if (requiresPickup && printedTier?.pickupPrice) {
        return printedTier.pickupPrice;
      }
      return printedTier?.price;
    }
    return null;
  };

  const canProceed =
    selectedDeliveryMethod &&
    (selectedDeliveryMethod === "digital" ||
      (selectedDeliveryMethod === "printed" &&
        printedTier &&
        requiresPickup !== undefined));

  // Loading states
  if (!countryPricing || isRecoveringOrder) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        <Card variant="elevated" className="max-w-sm w-full">
          <CardBody className="p-6 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <H3 className="mb-2">
              {isRecoveringOrder ? "Loading Order..." : "Loading..."}
            </H3>
            <Paragraph size="sm" className="text-gray-600 dark:text-gray-400">
              Please wait a moment
            </Paragraph>
          </CardBody>
        </Card>
      </div>
    );
  }

  // Error states
  if (orderRecoveryError || (!order && !orderId) || !order) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        <Card variant="elevated" className="max-w-sm w-full">
          <CardBody className="p-6 text-center">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <H3 className="mb-3 text-red-800 dark:text-red-200">
              {orderRecoveryError ? "Error Loading Order" : "Order Not Found"}
            </H3>
            <Paragraph
              size="sm"
              className="mb-4 text-gray-600 dark:text-gray-400"
            >
              {orderRecoveryError || "Please go back and try again."}
            </Paragraph>
            <Button
              onClick={() => navigate(ROUTES.HOME)}
              colorScheme="primary"
              size="sm"
            >
              Go Home
            </Button>
          </CardBody>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 mt-16">
      <MetaTags
        title="Choose Your Delivery Method"
        description="Select how you'd like to receive your personalized storybook."
        type="article"
        noIndex={true}
      />

      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-4xl mx-auto px-4 py-4 md:py-6">
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<ArrowLeft className="w-4 h-4" />}
              onClick={handleGoBack}
              className="text-gray-600 dark:text-gray-400"
            >
              Back
            </Button>
          </div>

          <div className="text-center">
            <Badge variant="outline" className="mb-3 text-xs md:text-sm">
              <Sparkles className="w-3 h-3 mr-1" />
              Almost Ready!
            </Badge>

            <H1
              size="xl"
              weight="bold"
              className="mb-2 text-gray-900 dark:text-white md:text-3xl"
            >
              Choose Delivery
            </H1>

            <Paragraph
              size="sm"
              className="text-gray-600 dark:text-gray-400 md:text-base md:max-w-2xl md:mx-auto"
            >
              How would you like to receive{" "}
              <span className="font-medium text-blue-600 dark:text-blue-400">
                "{order.storyDetails.title}"
              </span>
              ?
            </Paragraph>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-4 md:p-6 lg:p-8">
        {/* Delivery Options - Responsive Grid */}
        <div
          className={cn(
            "grid gap-4 md:gap-6 lg:gap-8 mb-8",
            printedTier
              ? "grid-cols-1 md:grid-cols-2"
              : "grid-cols-1 max-w-md mx-auto"
          )}
        >
          {/* Digital Option */}
          <Card
            variant="outline"
            className={cn(
              "cursor-pointer transition-all duration-200 relative h-full",
              selectedDeliveryMethod === "digital"
                ? "ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20"
                : "hover:shadow-md hover:border-gray-300 dark:hover:border-gray-600"
            )}
            onClick={() => handleDeliveryMethodChange("digital")}
          >
            <CardBody className="p-4 pt-6 md:p-6 md:pt-8">
              <div className="flex items-start justify-between mb-4 md:mb-6">
                <div className="flex items-center gap-3 md:gap-4 flex-1">
                  <div
                    className={cn(
                      "w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center",
                      selectedDeliveryMethod === "digital"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                    )}
                  >
                    <Download className="w-5 h-5 md:w-6 md:h-6" />
                  </div>

                  <div className="flex-1">
                    <H3
                      size="md"
                      weight="bold"
                      className="text-gray-900 dark:text-white md:text-lg"
                    >
                      Digital Download
                    </H3>
                    <div className="flex items-center gap-2 mt-1">
                      <PriceTag
                        amount={digitalTier?.price!}
                        currency={countryPricing?.currency || "USD"}
                        size="sm"
                        variant="default"
                        className="font-semibold md:text-lg"
                      />
                      <span className="text-gray-400">•</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400 md:text-base">
                        Instant
                      </span>
                    </div>
                  </div>
                </div>

                {selectedDeliveryMethod === "digital" && (
                  <div className="w-5 h-5 md:w-6 md:h-6 bg-blue-500 rounded-full flex items-center justify-center ml-2">
                    <Check className="w-3 h-3 md:w-4 md:h-4 text-white" />
                  </div>
                )}
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 mb-4 md:mb-6">
                <Paragraph
                  size="xs"
                  className="text-gray-600 dark:text-gray-400 md:text-sm"
                >
                  ✓ Download immediately • ✓ Print unlimited copies • ✓ All
                  devices
                </Paragraph>
              </div>

              <Button
                variant={
                  selectedDeliveryMethod === "digital" ? "solid" : "outline"
                }
                size="sm"
                fullWidth
                className="font-medium md:text-base md:py-3"
              >
                {selectedDeliveryMethod === "digital" ? "SELECTED ✓" : "SELECT"}{" "}
                →
              </Button>
            </CardBody>
          </Card>

          {/* Physical Option - Only show if printedTier exists */}
          {printedTier && (
            <Card
              variant="outline"
              className={cn(
                "cursor-pointer transition-all duration-200 relative h-full",
                selectedDeliveryMethod === "printed"
                  ? "ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20"
                  : "hover:shadow-md hover:border-gray-300 dark:hover:border-gray-600"
              )}
              onClick={() => handleDeliveryMethodChange("printed")}
            >
              <CardBody className="p-4 pt-6 md:p-6 md:pt-8">
                <div className="flex items-start justify-between mb-4 md:mb-6">
                  <div className="flex items-center gap-3 md:gap-4 flex-1">
                    <div
                      className={cn(
                        "w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center",
                        selectedDeliveryMethod === "printed"
                          ? "bg-blue-500 text-white"
                          : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                      )}
                    >
                      <Package className="w-5 h-5 md:w-6 md:h-6" />
                    </div>

                    <div className="flex-1">
                      <H3
                        size="md"
                        weight="bold"
                        className="text-gray-900 dark:text-white md:text-lg"
                      >
                        Physical Book
                      </H3>
                      <div className="flex items-center gap-2 mt-1">
                        <PriceTag
                          amount={
                            requiresPickup && printedTier?.pickupPrice
                              ? printedTier.pickupPrice
                              : printedTier?.price
                          }
                          currency={countryPricing?.currency || "USD"}
                          size="sm"
                          variant="default"
                          className="font-semibold md:text-lg"
                        />
                        <span className="text-gray-400">•</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400 md:text-base">
                          {requiresPickup ? "2-3 days" : "5-7 days"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {selectedDeliveryMethod === "printed" && (
                    <div className="w-5 h-5 md:w-6 md:h-6 bg-blue-500 rounded-full flex items-center justify-center ml-2">
                      <Check className="w-3 h-3 md:w-4 md:h-4 text-white" />
                    </div>
                  )}
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 mb-4 md:mb-6">
                  <Paragraph
                    size="xs"
                    className="text-gray-600 dark:text-gray-400 md:text-sm"
                  >
                    ✓ Premium hardcover • ✓ Gift-ready • ✓ Digital copy included
                  </Paragraph>
                </div>

                <Button
                  variant={
                    selectedDeliveryMethod === "printed" ? "solid" : "outline"
                  }
                  size="sm"
                  fullWidth
                  className="font-medium md:text-base md:py-3"
                >
                  {selectedDeliveryMethod === "printed"
                    ? "SELECTED ✓"
                    : "SELECT"}{" "}
                  →
                </Button>
              </CardBody>
            </Card>
          )}
        </div>

        {/* Delivery Sub-Options for Printed Books */}
        {selectedDeliveryMethod === "printed" && printedTier && (
          <div className="max-w-2xl mx-auto mb-8">
            <DeliveryOptions
              requiresPickup={requiresPickup}
              selectedTier={printedTier}
              currency={countryPricing?.currency || "USD"}
              onDeliveryOptionChange={async (pickup) => {
                setRequiresPickup(pickup);
                // Update the order's requiresPickup field in the database
                if (order?._id && selectedDeliveryMethod === "printed") {
                  try {
                    await dispatch(
                      editorActions.updateOrderPricingTierThunk({
                        orderId: order._id,
                        priceTierType: "printed",
                        requiresPickup: pickup,
                      })
                    );
                  } catch (error) {
                    console.error(
                      "Failed to update order pickup option:",
                      error
                    );
                  }
                }
              }}
            />
          </div>
        )}

        {/* Checkout Summary */}
        {selectedDeliveryMethod && canProceed && (
          <Card
            variant="elevated"
            className="bg-white dark:bg-gray-800 max-w-lg mx-auto"
          >
            <CardBody className="p-4 md:p-6">
              <div className="flex items-center gap-2 mb-3 md:mb-4">
                <Shield className="w-4 h-4 text-green-500" />
                <H3
                  size="sm"
                  weight="semibold"
                  className="text-gray-900 dark:text-white md:text-base"
                >
                  Order Summary
                </H3>
              </div>

              <div className="space-y-3 mb-4 md:mb-6">
                <div className="flex justify-between items-center text-sm md:text-base">
                  <span className="text-gray-600 dark:text-gray-400">Book</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    "{order.storyDetails.title}"
                  </span>
                </div>

                <div className="flex justify-between items-center text-sm md:text-base">
                  <span className="text-gray-600 dark:text-gray-400">
                    Delivery
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {selectedDeliveryMethod === "digital"
                      ? "Digital Download"
                      : "Physical Book"}
                  </span>
                </div>

                {selectedDeliveryMethod === "printed" &&
                  requiresPickup !== undefined && (
                    <div className="flex justify-between items-center text-sm md:text-base">
                      <span className="text-gray-600 dark:text-gray-400">
                        Method
                      </span>
                      <div className="flex items-center gap-1">
                        <Truck className="w-3 h-3 text-blue-500" />
                        <span className="font-medium text-gray-900 dark:text-white">
                          {requiresPickup ? "Pickup" : "Delivery"}
                        </span>
                        {requiresPickup && (
                          <Badge
                            variant="outline"
                            className="ml-1 text-xs bg-green-50 text-green-700 border-green-200"
                          >
                            Save ${pickupSavings}
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}

                <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-900 dark:text-white md:text-lg">
                      Total
                    </span>
                    <PriceTag
                      amount={getSelectedPrice()!}
                      currency={countryPricing?.currency || "USD"}
                      size="md"
                      variant="primary"
                      className="text-lg font-bold md:text-xl"
                    />
                  </div>
                </div>
              </div>

              <Button
                onClick={handleProceedToCheckout}
                disabled={!canProceed || isLoading}
                isLoading={isLoading}
                loadingText="Processing..."
                colorScheme="primary"
                size="md"
                fullWidth
                className="font-semibold md:text-base md:py-3"
              >
                Complete Purchase →
              </Button>

              <Paragraph
                size="xs"
                className="text-center text-gray-500 dark:text-gray-400 mt-3 md:text-sm"
              >
                🔒 Secure payment powered by Stripe
              </Paragraph>
            </CardBody>
          </Card>
        )}

        {!canProceed && selectedDeliveryMethod === "printed" && (
          <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg max-w-lg mx-auto">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300 text-sm md:text-base">
              <AlertCircle className="w-4 h-4" />
              <span>Please choose pickup or delivery option above</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
