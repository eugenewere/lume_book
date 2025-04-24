import React, { useCallback } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { BookCover } from "./BookCover";
import { GeneratedPage } from "../../models/order.model";
import { CompleteOrderButton } from "./CompleteOrderButton";
import { editorSelectors } from "../../store/editor/editor.selectors";
import { PaymentService } from "../../services/http/payment.service";
import { CreateCheckoutSessionRequest } from "../../types/payment/CheckoutSession.type";
import { PaymentCurrencyEnum } from "../../enums/paymentCurrency.enum";
import { SESSION_ID_KEY } from "../../constants/app";
import { EditableStoryContentExposedMethodsRef } from "./EditableStoryContent";

interface BookInfoProps {
  storyEditorRef: React.RefObject<EditableStoryContentExposedMethodsRef | null>;
}

export const BookInfo: React.FC<BookInfoProps> = ({ storyEditorRef }) => {
  const location = useLocation();

  // Get data from Redux instead of props
  const order = useSelector(editorSelectors.selectOrder);
  const childBookInfo = useSelector(editorSelectors.selectChildBookInfo);
  const isPreviewMode = useSelector(editorSelectors.selectIsPreviewMode);

  // Get session ID from URL query params
  const queryParams = new URLSearchParams(location.search);
  const sessionId = queryParams.get(SESSION_ID_KEY);

  // Derive values from Redux state
  const bookTitle = order?.storyDetails?.title || "Adventure Book";
  const childName = order?.profileInfo?.name || "Child";
  const displayImageUrl =
    order?.storyDetails?.pages?.[0]?.imageUrl ||
    childBookInfo.generatedCoverImage ||
    "";
  const childImageUrl =
    order?.profileInfo?.originalChildImageUrl || childBookInfo.uploadedImageSrc;
  const childAge = order?.profileInfo?.age;

  // Get content pages
  const storyPages = order?.storyDetails?.pages || [];
  const contentPages = storyPages.filter(
    (page: GeneratedPage) => page.pageNumber !== 0
  );
  const totalPages = contentPages.length;
  const isPaid = !isPreviewMode;

  // Handle purchase
  const handlePurchase = useCallback(async () => {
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

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8 transition-all">
      <div className="flex flex-col md:flex-row gap-6 items-center justify-center">
        <div className="md:w-1/3 max-w-[250px] relative">
          <BookCover
            imageUrl={displayImageUrl}
            title={bookTitle}
            childName={childName}
          />

          {childImageUrl && (
            <div className="absolute -bottom-3 -right-3 md:-right-5 z-10">
              <div className="relative group">
                <div className="h-16 w-16 rounded-full overflow-hidden border-4 border-white dark:border-gray-700 shadow-lg">
                  <img
                    src={childImageUrl}
                    alt="Original uploaded photo"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div
                  className="absolute -bottom-1 -right-1 bg-primary-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center cursor-pointer group-hover:bg-primary-600"
                  onClick={() => window.open(childImageUrl, "_blank")}
                  title="View original photo"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-4 h-4"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.25 5.5a.75.75 0 00-.75.75v8.5c0 .414.336.75.75.75h8.5a.75.75 0 00.75-.75v-4a.75.75 0 011.5 0v4A2.25 2.25 0 0112.75 17h-8.5A2.25 2.25 0 012 14.75v-8.5A2.25 2.25 0 014.25 4h5a.75.75 0 010 1.5h-5z"
                      clipRule="evenodd"
                    />
                    <path
                      fillRule="evenodd"
                      d="M6.194 12.753a.75.75 0 001.06.053L16.5 4.44v2.81a.75.75 0 001.5 0v-4.5a.75.75 0 00-.75-.75h-4.5a.75.75 0 000 1.5h2.553l-9.056 8.194a.75.75 0 00-.053 1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="md:w-2/3 max-w-xl">
          <div className="text-center md:text-left">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-2">
              {bookTitle}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              A personalized adventure featuring {childName}
            </p>

            <div className="flex items-center justify-center md:justify-start text-gray-600 dark:text-gray-300 mb-4">
              <span className="font-medium">{totalPages} pages</span>
              <span className="mx-2">•</span>
              <span>Age: {childAge || "Unknown"}</span>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3 mt-4 justify-center md:justify-start">
              {/* Complete Order button (submits current story state and finalizes order) */}
              {isPaid && sessionId && (
                <CompleteOrderButton
                  sessionId={sessionId}
                  storyEditorRef={storyEditorRef}
                />
              )}
            </div>

            {/* Purchase banner (only for preview mode) */}
            {isPreviewMode && (
              <div className="mt-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-md p-3">
                <div className="flex items-center flex-col md:flex-row">
                  <span className="text-amber-600 dark:text-amber-400 font-medium text-sm text-center md:text-left mb-2 md:mb-0">
                    Enjoying the story? Support us by purchasing the full
                    version!
                  </span>
                  <button
                    onClick={handlePurchase}
                    className="md:ml-auto bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 text-sm rounded-md transition-colors"
                  >
                    Purchase
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
