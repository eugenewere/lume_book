import React, { useCallback, useEffect } from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { useAppDispatch } from "../store";
import { editorSelectors } from "../store/editor/editor.selectors";
import { generatePartialStoryThunk } from "../store/editor/editor.thunks";
import { GeneratePartialStoryWithAvatarRequest } from "../types/stories/generatePartialStoryWithAvatar.type";
import { CreateCheckoutSessionRequest } from "../types/payment/CheckoutSession.type";
import { PaymentCurrencyEnum } from "../enums/paymentCurrency.enum";
import { PaymentService } from "../services/http/payment.service";
import { GeneratedPage } from "../models/order.model";

// Editor components
import { EditorLoading } from "../components/editor/EditorLoading";
import { EditorError } from "../components/editor/EditorError";
import { EditorNoOrder } from "../components/editor/EditorNoOrder";
import { OrderInfoBar } from "../components/editor/OrderInfoBar";
import { BookInfo } from "../components/editor/BookInfo";
import { StoryContent } from "../components/editor/StoryContent";
import { EditorFooter } from "../components/editor/EditorFooter";
import { editorActions } from "../store/editor/editor.actions";

export const EditorPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const selectedStoryId = useSelector(editorSelectors.selectSelectedStoryId);
  const childBookInfo = useSelector(editorSelectors.selectChildBookInfo);

  const order = useSelector(editorSelectors.selectOrder);
  const isLoading = useSelector(editorSelectors.selectIsLoading);
  const error = useSelector(editorSelectors.selectError);

  const queryParams = new URLSearchParams(location.search);
  const sessionId = queryParams.get("session_id");

  // Call the API when component mounts
  useEffect(() => {
    if (sessionId) {
      dispatch(
        editorActions.verifyPaymentAndGetFullStoryThunk({
          sessionId,
        })
      );
      return;
    }

    const handlePartialStoryGenerated = async () => {
      if (
        !childBookInfo.childProfile ||
        !selectedStoryId ||
        !childBookInfo.generatedCoverImage ||
        !childBookInfo.uploadedImageSrc
      ) {
        navigate("/");
        return;
      }

      const request: GeneratePartialStoryWithAvatarRequest = {
        storyId: selectedStoryId,
        profileInfo: {
          ...childBookInfo.childProfile,
          originalChildImageUrl: childBookInfo.uploadedImageSrc,
        },
        coverImageUrl: childBookInfo.generatedCoverImage,
      };

      dispatch(generatePartialStoryThunk(request));
    };

    handlePartialStoryGenerated();
  }, []);

  const handleUnlock = useCallback(async () => {
    if (!order?._id) return;

    const item: CreateCheckoutSessionRequest = {
      amount: 1,
      currency: PaymentCurrencyEnum.USD,
      orderId: order?._id,
      bookTitle: order?.storyDetails.title,
    };

    const response = await PaymentService.createCheckoutSession(item);

    if (!response.isSucceeded || !response.data) return;

    window.location.href = response.data.url;
  }, [order]);

  // Loading state
  if (isLoading) {
    return <EditorLoading />;
  }

  // Error state
  if (error) {
    return <EditorError errorMessage={error} />;
  }

  // No order state
  if (!order) {
    return <EditorNoOrder />;
  }

  // Get data from order
  const bookTitle = order.storyDetails.title || "Adventure Book";
  const childName = order.profileInfo?.name || "Child";
  const displayImageUrl =
    order.storyDetails.pages[0].imageUrl ||
    childBookInfo.generatedCoverImage ||
    "";
  const storyPages = order.storyDetails.pages || [];
  const contentPages = storyPages.filter(
    (page: GeneratedPage) => page.pageNumber !== 0
  );
  const totalPages = contentPages.length;
  const isPreviewMode = order.storyDetails.previewMode;

  return (
    <div className="relative bg-blue-50 dark:bg-gray-900 min-h-screen pb-32">
      <OrderInfoBar orderId={order._id} />

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <BookInfo
          displayImageUrl={displayImageUrl}
          bookTitle={bookTitle}
          childName={childName}
          childImageUrl={
            order.profileInfo.originalChildImageUrl ||
            childBookInfo.uploadedImageSrc
          }
          totalPages={totalPages}
          childAge={order.profileInfo?.age}
          isPreviewMode={isPreviewMode}
          onPurchase={handleUnlock}
          contentPages={contentPages}
          sessionId={sessionId}
        />

        <StoryContent
          isPreviewMode={isPreviewMode}
          onUnlock={handleUnlock}
          contentPages={contentPages}
          totalPageCount={order.storyDetails.totalPageCount}
        />
      </div>

      <EditorFooter />
    </div>
  );
};
