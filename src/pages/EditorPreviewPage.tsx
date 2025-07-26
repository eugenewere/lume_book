import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Package, Download, MapPin, Home, Check } from "lucide-react";
import { editorSelectors } from "../store/editor/editor.selectors";
import { MetaTags } from "../components/seo/MetaTags";
import {
  EditorNoOrder,
  OrderInfoBar,
  StoryContent,
  EditorFooter,
  GenerationStatus,
  PreviewBookInfo,
  FloatingActionButton,
} from "../components/editor";
import { Card, CardBody, Paragraph, Badge, Button } from "../components/ui";
import { useSocketImage } from "../hooks/useSocketImage";
import { useAppDispatch } from "../store";
import { generatePartialStoryThunk } from "../store/editor/editor.thunks";
import { editorActions } from "../store/editor/editor.actions";
import { ROUTES } from "../constants/app.constants";

export const EditorPreviewPage: React.FC = () => {
  const order = useSelector(editorSelectors.order);
  const generatedPagesMap = useSelector(editorSelectors.generatedPagesMap);
  const isGenerationComplete = useSelector(
    editorSelectors.isGenerationComplete
  );
  const hasGeneratedPages = useSelector(editorSelectors.hasGeneratedPages);
  const selectedDeliveryOption = useSelector(
    editorSelectors.selectedDeliveryOption
  );
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { orderId } = useParams<{ orderId: string }>();

  const [isRecoveringOrder, setIsRecoveringOrder] = useState(false);
  const [orderRecoveryError, setOrderRecoveryError] = useState<string | null>(
    null
  );

  useSocketImage({
    type: "partial",
  });

  useEffect(() => {
    handlePartialStoryGenerated();
  }, []);

  const handlePartialStoryGenerated = useCallback(async () => {
    if (!order) return;

    if (hasGeneratedPages) return;

    dispatch(
      generatePartialStoryThunk({
        storyId: order.storyDetails.id,
        orderId: order._id,
      })
    );
  }, [order, hasGeneratedPages]);

  const handleUnlock = useCallback(() => {
    if (!order?._id) return;
    navigate(`${ROUTES.DELIVERY_SELECTION}?orderId=${order._id}`);
  }, [order, navigate]);

  // Show loading state while recovering order
  if (isRecoveringOrder) {
    return (
      <div className="min-h-screen bg-blue-50 dark:bg-gray-900 flex items-center justify-center">
        <Card variant="elevated" className="max-w-md mx-auto">
          <CardBody className="p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold mb-4">Loading Story...</h3>
            <Paragraph className="text-gray-600 dark:text-gray-300">
              Please wait while we retrieve your story details.
            </Paragraph>
          </CardBody>
        </Card>
      </div>
    );
  }

  // Show error state if order recovery failed
  if (orderRecoveryError) {
    return (
      <div className="min-h-screen bg-blue-50 dark:bg-gray-900 flex items-center justify-center">
        <Card variant="elevated" className="max-w-md mx-auto">
          <CardBody className="p-8 text-center">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-6 h-6 text-red-600 dark:text-red-400">⚠️</div>
            </div>
            <h3 className="text-lg font-semibold mb-4 text-red-800 dark:text-red-200">
              Error Loading Story
            </h3>
            <Paragraph className="mb-6 text-gray-600 dark:text-gray-300">
              {orderRecoveryError}
            </Paragraph>
            <div className="flex gap-3 justify-center">
              <Button variant="ghost" onClick={() => navigate(ROUTES.HOME)}>
                Go Home
              </Button>
              <Button
                onClick={async () => {
                  if (!orderId) return;

                  setOrderRecoveryError(null);
                  setIsRecoveringOrder(true);

                  try {
                    const resultAction = await dispatch(
                      editorActions.getOrderByIdThunk(orderId)
                    );

                    if (
                      editorActions.getOrderByIdThunk.rejected.match(
                        resultAction
                      )
                    ) {
                      setOrderRecoveryError(
                        "Failed to load order. Please try again."
                      );
                    }
                  } catch (error) {
                    console.error("Error recovering order:", error);
                    setOrderRecoveryError(
                      "Failed to load order. Please try again."
                    );
                  } finally {
                    setIsRecoveringOrder(false);
                  }
                }}
                colorScheme="primary"
              >
                Retry
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>
    );
  }

  if (!order) {
    return <EditorNoOrder />;
  }

  return (
    <div className="relative bg-blue-50 dark:bg-gray-900 min-h-screen pb-32">
      <MetaTags
        title={`Preview ${order.storyDetails.title}`}
        description={`Preview your personalized storybook featuring ${order.profileInfo.name}. See your unique adventure with custom text and images.`}
        type="article"
        noIndex={true}
        image={order.storyDetails.pages[0].imageUrl}
      />
      <OrderInfoBar orderId={order._id} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <PreviewBookInfo />

        <GenerationStatus />

        {/* Delivery Option Indicator */}
        {selectedDeliveryOption && (
          <div className="mb-6">
            <Card
              variant="outline"
              className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800"
            >
              <CardBody className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                      {selectedDeliveryOption.deliveryMethod === "digital" ? (
                        <Download className="w-5 h-5 text-green-600 dark:text-green-400" />
                      ) : (
                        <Package className="w-5 h-5 text-green-600 dark:text-green-400" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <Paragraph
                          weight="semibold"
                          className="text-green-800 dark:text-green-200"
                        >
                          {selectedDeliveryOption.deliveryMethod === "digital"
                            ? "Digital Download Selected"
                            : "Premium Hardcover Selected"}
                        </Paragraph>
                        <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                      </div>
                      {selectedDeliveryOption.deliveryMethod === "printed" && (
                        <div className="flex items-center gap-2 mt-1">
                          {selectedDeliveryOption.requiresPickup ? (
                            <MapPin className="w-4 h-4 text-green-600 dark:text-green-400" />
                          ) : (
                            <Home className="w-4 h-4 text-green-600 dark:text-green-400" />
                          )}
                          <Paragraph
                            size="sm"
                            className="text-green-700 dark:text-green-300"
                          >
                            {selectedDeliveryOption.requiresPickup
                              ? "Self Pickup"
                              : "Home Delivery"}
                          </Paragraph>
                        </div>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleUnlock}
                    className="text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900"
                  >
                    Change
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>
        )}

        <StoryContent generatedPagesMap={generatedPagesMap} />

        <FloatingActionButton
          onClick={handleUnlock}
          disabled={!isGenerationComplete}
        >
          {selectedDeliveryOption
            ? selectedDeliveryOption.deliveryMethod === "digital"
              ? "💳 Proceed to Checkout - Digital Download"
              : `💳 Proceed to Checkout - ${
                  selectedDeliveryOption.requiresPickup
                    ? "Self Pickup"
                    : "Home Delivery"
                }`
            : "🔓 Unlock Full Story!"}
        </FloatingActionButton>
      </div>
      <EditorFooter />
    </div>
  );
};
