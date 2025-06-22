import React, { useCallback, useEffect } from "react";
import { useSelector } from "react-redux";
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
import { useSocketImage } from "../hooks/useSocketImage";
import { useAppDispatch } from "../store";
import { generatePartialStoryThunk } from "../store/editor/editor.thunks";
import { PaymentService } from "../services/http/payment.service";
import { CreateCheckoutSessionRequest } from "../types/payment/CheckoutSession.type";

export const EditorPreviewPage: React.FC = () => {
  const order = useSelector(editorSelectors.order);
  const generatedPagesMap = useSelector(editorSelectors.generatedPagesMap);
  const isGenerationComplete = useSelector(
    editorSelectors.isGenerationComplete
  );
  const dispatch = useAppDispatch();

  useSocketImage({
    type: "partial",
  });

  useEffect(() => {
    handlePartialStoryGenerated();
  }, []);

  const handlePartialStoryGenerated = useCallback(async () => {
    if (!order) return;

    dispatch(
      generatePartialStoryThunk({
        storyId: order.storyDetails.id,
        orderId: order._id,
      })
    );
  }, [order]);

  const handleUnlock = useCallback(async () => {
    if (!order?._id) return;

    const item: CreateCheckoutSessionRequest = {
      orderId: order._id,
      bookTitle: order?.storyDetails?.title || "Adventure Book",
    };

    const response = await PaymentService.createCheckoutSession(item);

    if (!response.isSucceeded || !response.data) return;

    window.location.href = response.data.url;
  }, [order]);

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

        <StoryContent generatedPagesMap={generatedPagesMap} />

        <FloatingActionButton
          onClick={handleUnlock}
          disabled={!isGenerationComplete}
        >
          🔓 Unlock Full Story!
        </FloatingActionButton>
      </div>
      <EditorFooter />
    </div>
  );
};
