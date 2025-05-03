import React, { useCallback } from "react";
import { useSelector } from "react-redux";
import { BookCover } from "./BookCover";
import { GeneratedPage } from "../../models/order.model";
import { CompleteOrderButton } from "./CompleteOrderButton";
import { editorSelectors } from "../../store/editor/editor.selectors";
import { PaymentService } from "../../services/http/payment.service";
import { CreateCheckoutSessionRequest } from "../../types/payment/CheckoutSession.type";
import { PaymentCurrencyEnum } from "../../enums/paymentCurrency.enum";
import { EditableStoryContentExposedMethodsRef } from "./EditableStoryContent";
import { ExternalLink } from "../ui/icons";

interface BookInfoProps {
  storyEditorRef: React.RefObject<EditableStoryContentExposedMethodsRef | null>;
}

export const BookInfo: React.FC<BookInfoProps> = ({ storyEditorRef }) => {
  const order = useSelector(editorSelectors.order);
  const isPreviewMode = useSelector(editorSelectors.isPreviewMode);
  const generatedCoverImage = useSelector(editorSelectors.coverImage);

  const bookTitle = order?.storyDetails?.title || "Adventure Book";
  const childName = order?.profileInfo?.name || "Child";
  const displayImageUrl =
    order?.storyDetails?.pages?.[0]?.imageUrl || generatedCoverImage || "";
  const childImageUrl = order?.profileInfo?.originalChildImageUrl;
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
                  <ExternalLink className="w-4 h-4" />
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

            <div className="flex flex-wrap gap-3 mt-4 justify-center md:justify-start">
              {isPaid && (
                <CompleteOrderButton storyEditorRef={storyEditorRef} />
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
