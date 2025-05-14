import React, { useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, Printer, X } from "lucide-react";
import { orderApiService } from "../../../services/http/order.service";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { editorSelectors } from "../../../store/editor/editor.selectors";
import { ROUTES } from "../../../constants/app";
import { GeneratedPage } from "../../../models/order.model";
import { useToast } from "../../../hooks/useToast";
import { useScrollLock } from "../../../hooks/useScrollLock";
import { formatLongText } from "../../../utils/common.utils";
import { useAppDispatch } from "../../../store";
import { editorActions } from "../../../store/editor/editor.actions";

interface BookPreviewProps {
  onPrint?: () => void;
}

export const BookPreview: React.FC<BookPreviewProps> = ({ onPrint }) => {
  useScrollLock(true);

  const { info, success } = useToast();
  const storyDetails = useSelector(editorSelectors.storyDetails);
  const profileInfo = useSelector(editorSelectors.profileInfo);
  const orderId = useSelector(editorSelectors.orderId);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [currentPage, setCurrentPage] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const bookTitle = storyDetails?.title || "Adventure Book";
  const childName = profileInfo?.name || "Child";

  const handleCompleteOrder = useCallback(async () => {
    if (!orderId) return;

    setIsSubmitting(true);
    info("This operation may take a few moments to complete.");

    const response = await orderApiService.completeOrder({
      orderId,
    });

    setIsSubmitting(false);

    if (!response.isSucceeded) return;

    success("Order completed successfully!");
    navigate(ROUTES.ORDER_COMPLETE);
  }, [orderId, success, info]);

  const handleNextPage = useCallback(() => {
    if (currentPage < storyDetails?.totalPageCount! - 1) {
      setCurrentPage(currentPage + 1);
    }
  }, [currentPage, storyDetails?.totalPageCount]);

  const handlePrevPage = useCallback(() => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  }, [currentPage]);

  const handleOnClose = useCallback(() => {
    if (isSubmitting) return;

    dispatch(editorActions.closeBookPreviewModal());
  }, [isSubmitting]);

  // Restored renderCoverPage function with the proper styling
  const renderCoverPage = useCallback(() => {
    return (
      <div className="h-full w-full bg-white dark:bg-gray-800 rounded-lg shadow-inner overflow-hidden">
        <div className="flex flex-col h-full">
          {/* Page header */}
          <div className="bg-blue-50 dark:bg-gray-700 p-2 flex items-center">
            <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
              Cover
            </span>
          </div>

          {/* Cover content */}
          <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
            {/* Cover image */}
            <div className="w-full md:w-1/2 p-4">
              <div className="h-full rounded-lg overflow-hidden bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
                {storyDetails?.pages?.[0]?.imageUrl ? (
                  <img
                    src={storyDetails.pages[0].imageUrl}
                    alt={`${bookTitle} Cover`}
                    className="max-h-full max-w-full object-contain"
                  />
                ) : (
                  <div className="w-full h-full min-h-[200px] flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                    <p className="text-gray-500 dark:text-gray-400">
                      No cover image available
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Cover text */}
            <div className="p-6 md:w-1/2 overflow-y-auto flex flex-col items-center justify-center">
              <h1 className="text-3xl font-bold text-center text-blue-900 dark:text-blue-100 mb-4 break-words break-normal whitespace-pre-wrap">
                {bookTitle}
              </h1>
              <p className="text-xl text-center text-blue-700 dark:text-blue-300 break-words break-normal whitespace-pre-wrap">
                A magical adventure with {childName}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }, [storyDetails, bookTitle, childName]);

  // Function to render content pages
  const renderContentPage = useCallback((page: GeneratedPage) => {
    return (
      <div className="h-full w-full bg-white dark:bg-gray-800 rounded-lg shadow-inner overflow-hidden">
        <div className="flex flex-col h-full">
          {/* Page header */}
          <div className="bg-blue-50 dark:bg-gray-700 p-2 flex items-center">
            <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
              Page {page.pageNumber}
            </span>
          </div>

          {/* Page content */}
          <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
            {/* Page image */}
            {page.imageUrl && (
              <div className="w-full md:w-1/2 p-4">
                <div className="h-full rounded-lg overflow-hidden bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
                  <img
                    src={page.imageUrl}
                    alt={`Page ${page.pageNumber} illustration`}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>
            )}

            {/* Page text */}
            <div
              className={`p-6 ${
                page.imageUrl ? "md:w-1/2" : "w-full"
              } overflow-y-auto`}
            >
              <div className="space-y-4 break-words break-normal">
                {page.text &&
                  formatLongText(page.text.join(" ")).map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap text-center"
                    >
                      {paragraph}
                    </p>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }, []);

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 md:p-8 overflow-y-auto">
      <div className="bg-blue-100 dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh] my-4">
        {/* Header controls */}
        <div className="bg-white dark:bg-gray-900 p-3 flex items-center justify-between border-b border-blue-200 dark:border-gray-700">
          <div className="flex items-center space-x-4">
            {onPrint && (
              <button
                onClick={onPrint}
                className="flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
              >
                <Printer size={16} />
                <span>Print</span>
              </button>
            )}
          </div>

          <button
            onClick={handleOnClose}
            className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
            aria-label="Close preview"
          >
            <X size={20} />
          </button>
        </div>

        {/* Book content */}
        <div className="flex-1 flex flex-col p-4 md:p-8 overflow-y-auto">
          {/* Book page */}
          {storyDetails?.pages[currentPage] && (
            <div className="flex-1 bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
              {currentPage === 0
                ? renderCoverPage()
                : renderContentPage(storyDetails?.pages[currentPage])}
            </div>
          )}

          {/* Navigation controls */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 0}
                className="p-2 rounded-full bg-white dark:bg-gray-900 shadow-md text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                onClick={handleNextPage}
                disabled={currentPage === storyDetails?.totalPageCount! - 1}
                className="p-2 rounded-full bg-white dark:bg-gray-900 shadow-md text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleOnClose}
                className="px-4 py-2 text-sm font-medium rounded-md border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition-colors"
                disabled={isSubmitting}
              >
                Return to Edit
              </button>

              <button
                onClick={handleCompleteOrder}
                disabled={isSubmitting}
                className="px-4 py-2 text-sm font-medium rounded-md border border-green-500 bg-green-500 text-white hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Processing..." : "Complete Order"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
