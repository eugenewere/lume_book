import React, { useCallback, useEffect, useState, useRef } from "react";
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
import { StoryEditRequest } from "../types/schemas/story-edit.schema";
import { MetaTags } from "../components/seo/MetaTags";

// Editor components
import { EditorLoading } from "../components/editor/EditorLoading";
import { EditorError } from "../components/editor/EditorError";
import { EditorNoOrder } from "../components/editor/EditorNoOrder";
import { OrderInfoBar } from "../components/editor/OrderInfoBar";
import { BookInfo } from "../components/editor/BookInfo";
import { StoryContent } from "../components/editor/StoryContent";
import {
  EditableStoryContent,
  EditableStoryContentExposedMethodsRef,
} from "../components/editor/EditableStoryContent";
import { EditorFooter } from "../components/editor/EditorFooter";
import { editorActions } from "../store/editor/editor.actions";
import { ROUTES, SESSION_ID_KEY } from "../constants/app";
import { UpdateOrderStoryPagesResponse } from "../types/orders/UpdateOrderStoryPages.type";
import { ApiResponse } from "../types/api-base";

export const EditorPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const storyEditorRef = useRef<EditableStoryContentExposedMethodsRef>(null);

  const selectedStoryId = useSelector(editorSelectors.selectSelectedStoryId);
  const childBookInfo = useSelector(editorSelectors.selectChildBookInfo);
  const order = useSelector(editorSelectors.selectOrder);
  const isLoading = useSelector(editorSelectors.selectIsLoading);
  const error = useSelector(editorSelectors.selectError);
  const [isSaving, setIsSaving] = useState(false);

  const queryParams = new URLSearchParams(location.search);
  const sessionId = queryParams.get(SESSION_ID_KEY);

  useEffect(() => {
    if (!sessionId) {
      handlePartialStoryGenerated();
      return;
    }

    dispatch(
      editorActions.verifyPaymentAndGetFullStoryThunk({
        sessionId,
      })
    );
  }, []);

  const handlePartialStoryGenerated = useCallback(async () => {
    if (
      !childBookInfo.childProfile ||
      !selectedStoryId ||
      !childBookInfo.generatedCoverImage ||
      !childBookInfo.uploadedImageSrc
    ) {
      navigate(ROUTES.HOME);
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
  }, [childBookInfo, selectedStoryId]);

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

  const saveStoryEdit = async (data: StoryEditRequest) => {
    if (!data || !data.orderId) return;
    setIsSaving(true);

    const updateOrderResponse = (
      await dispatch(editorActions.updateOrderStoryPagesThunk(data))
    ).payload as ApiResponse<UpdateOrderStoryPagesResponse>;

    if (!updateOrderResponse.isSucceeded || !updateOrderResponse.data) {
      setIsSaving(false);
      return;
    }

    setIsSaving(false);
  };

  const handleSaveClick = async () => {
    if (storyEditorRef.current) {
      await storyEditorRef.current.submitForm();
    }
  };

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

  // Add safety checks to prevent accessing properties of undefined
  const bookTitle = order?.storyDetails?.title || "Adventure Book";
  const childName = order?.profileInfo?.name || "Child";
  const displayImageUrl =
    order?.storyDetails?.pages?.[0]?.imageUrl ||
    childBookInfo.generatedCoverImage ||
    "";
  const storyPages = order?.storyDetails?.pages || [];
  const contentPages = storyPages.filter(
    (page: GeneratedPage) => page.pageNumber !== 0
  );
  const totalPages = contentPages.length;
  const isPreviewMode = order?.storyDetails?.previewMode ?? false;
  const isPaid = !isPreviewMode;

  return (
    <div className="relative bg-blue-50 dark:bg-gray-900 min-h-screen pb-32">
      <MetaTags
        title={`Edit ${bookTitle}`}
        description={`Edit your personalized storybook featuring ${childName}. Create a unique adventure with custom text and images.`}
        type="article"
        noIndex={isPreviewMode} // Don't index preview pages
        image={displayImageUrl}
      />
      <OrderInfoBar orderId={order._id} />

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
          onSave={isPaid ? handleSaveClick : undefined}
          isSaving={isSaving}
        />

        {isPaid ? (
          <EditableStoryContent
            ref={storyEditorRef}
            orderId={order._id}
            contentPages={contentPages}
            onSave={saveStoryEdit}
          />
        ) : (
          <StoryContent
            isPreviewMode={true}
            onUnlock={handleUnlock}
            contentPages={contentPages}
            totalPageCount={order.storyDetails.totalPageCount}
          />
        )}
      </div>

      <EditorFooter />
    </div>
  );
};
