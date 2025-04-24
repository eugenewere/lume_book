import React, { useCallback } from "react";
import { useSelector } from "react-redux";
import { GeneratedPage } from "../../models/order.model";
import { Lock, Sparkles, AlertCircle } from "lucide-react";
import { PaymentService } from "../../services/http/payment.service";
import { CreateCheckoutSessionRequest } from "../../types/payment/CheckoutSession.type";
import { PaymentCurrencyEnum } from "../../enums/paymentCurrency.enum";
import { editorSelectors } from "../../store/editor/editor.selectors";

interface StoryContentProps {
  isPreviewMode: boolean;
  onUnlock?: () => void;
  contentPages: GeneratedPage[];
  totalPageCount?: number;
}

export const StoryContent: React.FC<StoryContentProps> = ({
  isPreviewMode,
  onUnlock,
  contentPages = [],
  totalPageCount = 0,
}) => {
  const order = useSelector(editorSelectors.selectOrder);

  // Default unlock handler if not provided
  const handleUnlock = useCallback(async () => {
    if (!onUnlock && order?._id) {
      const item: CreateCheckoutSessionRequest = {
        amount: 1,
        currency: PaymentCurrencyEnum.USD,
        orderId: order._id,
        bookTitle: order?.storyDetails?.title || "Adventure Book",
      };

      const response = await PaymentService.createCheckoutSession(item);

      if (response.isSucceeded && response.data) {
        window.location.href = response.data.url;
      }
    } else if (onUnlock) {
      onUnlock();
    }
  }, [onUnlock, order]);

  // Show a placeholder for empty content
  if (!contentPages || contentPages.length === 0) {
    return (
      <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md text-center">
        <p className="text-gray-600 dark:text-gray-300">
          No story content available.
        </p>
      </div>
    );
  }

  // Calculate remaining pages to be generated
  const remainingPages = Math.max(0, totalPageCount - contentPages.length);

  return (
    <div className="space-y-8">
      {/* Minimal preview mode indicator */}
      {isPreviewMode && (
        <div className="mb-4 bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700 rounded-lg p-3 flex items-center justify-between shadow-sm">
          <div className="flex items-center">
            <div className="bg-amber-100 dark:bg-amber-800 p-2 rounded-full mr-3">
              <Lock className="h-4 w-4 text-amber-600 dark:text-amber-300" />
            </div>
            <div>
              <p className="text-amber-800 dark:text-amber-200 font-medium text-sm">
                Preview Mode
                <span className="hidden sm:inline">
                  {" "}
                  - Unlock to access the full story
                </span>
              </p>
            </div>
          </div>
          <button
            onClick={handleUnlock}
            className="flex items-center bg-amber-200 hover:bg-amber-300 dark:bg-amber-700 dark:hover:bg-amber-600 px-3 py-1 rounded text-amber-800 dark:text-amber-100 text-sm font-medium transition-colors"
          >
            <Sparkles className="h-3 w-3 mr-1" />
            Unlock
          </button>
        </div>
      )}

      {/* Display existing content pages */}
      {contentPages.map((page) => (
        <div
          id={`page-${page.pageNumber}`}
          key={page.pageNumber}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden"
        >
          <div className="flex flex-col md:flex-row">
            {/* Page image */}
            {page.imageUrl && (
              <div className="w-full md:w-1/2 relative">
                <div className="aspect-square md:aspect-auto md:h-full">
                  <img
                    src={page.imageUrl}
                    alt={`Page ${page.pageNumber} illustration`}
                    className="w-full h-full object-contain md:object-cover"
                  />
                </div>
              </div>
            )}

            {/* Page text */}
            <div className={`p-6 ${page.imageUrl ? "md:w-1/2" : "w-full"}`}>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
                <span className="bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm font-bold">
                  {page.pageNumber}
                </span>
                Page {page.pageNumber}
              </h3>

              <div className="space-y-3">
                {page.text &&
                  page.text.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-gray-700 dark:text-gray-300 leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Display locked/upcoming pages if in preview mode and there are remaining pages */}
      {isPreviewMode && remainingPages > 0 && (
        <>
          <div className="flex items-center justify-center my-8">
            <div className="h-px bg-gray-200 dark:bg-gray-700 w-1/3"></div>
            <div className="mx-4 text-gray-400 dark:text-gray-500 text-sm font-medium">
              Locked Content
            </div>
            <div className="h-px bg-gray-200 dark:bg-gray-700 w-1/3"></div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {Array.from({ length: Math.min(remainingPages, 4) }).map(
              (_, idx) => {
                const pageNum = contentPages.length + idx + 1;
                return (
                  <div
                    key={`locked-${idx}`}
                    className="relative bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden filter blur-[2px]"
                  >
                    <div className="absolute inset-0 bg-white/50 dark:bg-gray-900/50 flex items-center justify-center z-10">
                      <div className="bg-amber-100 dark:bg-amber-800/80 p-3 rounded-full">
                        <Lock className="h-6 w-6 text-amber-600 dark:text-amber-300" />
                      </div>
                    </div>
                    <div className="h-40 bg-gradient-to-r from-gray-200 to-gray-100 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
                      <div className="text-center">
                        <h3 className="text-lg font-semibold text-gray-400 dark:text-gray-500 mb-1">
                          Page {pageNum}
                        </h3>
                        <p className="text-gray-400 dark:text-gray-500 text-sm">
                          Unlock to reveal more of the story
                        </p>
                      </div>
                    </div>
                  </div>
                );
              }
            )}
          </div>

          {remainingPages > 4 && (
            <div className="text-center mt-2 mb-6">
              <div className="inline-flex items-center bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-full text-gray-500 dark:text-gray-400 text-sm">
                <AlertCircle className="h-4 w-4 mr-2" />+{remainingPages - 4}{" "}
                more pages will be generated
              </div>
            </div>
          )}

          <div className="text-center mt-8">
            <button
              onClick={handleUnlock}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8 py-3 rounded-lg shadow-md font-bold flex items-center mx-auto transition-all duration-300 transform hover:-translate-y-1"
            >
              <Sparkles className="h-5 w-5 mr-2" />
              Unlock Full Story
            </button>
          </div>
        </>
      )}
    </div>
  );
};
