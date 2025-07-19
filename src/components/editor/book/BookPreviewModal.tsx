import React, { useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, Printer, X } from "lucide-react";
import { orderApiService } from "../../../services/http/order.service";
import { OrderCompletionConfirmDialog } from "./OrderCompletionConfirmDialog";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { editorSelectors } from "../../../store/editor/editor.selectors";
import { ROUTES } from "../../../constants/app.constants";
import { GeneratedPage } from "../../../models/order.model";
import { useToast } from "../../../hooks/useToast";
import { formatLongText } from "../../../utils/common.utils";
import { useAppDispatch } from "../../../store";
import { editorActions } from "../../../store/editor/editor.actions";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  Button,
  Card,
} from "../../ui";
import { Text } from "../../ui/atoms/Text/Text";
import { Heading } from "../../ui/atoms/Heading/Heading";
import { Image } from "../../ui/atoms/Image/Image";
import { Checkbox } from "../../ui/atoms/Checkbox/Checkbox";

export const BookPreviewModal: React.FC = () => {
  const { info, success } = useToast();
  const storyDetails = useSelector(editorSelectors.storyDetails);
  const profileInfo = useSelector(editorSelectors.profileInfo);
  const orderId = useSelector(editorSelectors.orderId);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [currentPage, setCurrentPage] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [showConfirmationDialog, setShowConfirmationDialog] = useState(false);

  const bookTitle = storyDetails?.title || "Adventure Book";
  const childName = profileInfo?.name || "Child";

  const handleCompleteOrderClick = useCallback(() => {
    setShowConfirmationDialog(true);
  }, []);

  const handleConfirmOrder = useCallback(async () => {
    if (!orderId) return;

    setShowConfirmationDialog(false);
    setIsSubmitting(true);
    info("This operation may take a few moments to complete.");

    const response = await orderApiService.completeOrder({
      orderId,
    });

    setIsSubmitting(false);

    if (!response.isSucceeded) return;

    success("Order completed successfully!");
    navigate(ROUTES.ORDER_COMPLETE);
  }, [orderId, success, info, navigate]);

  const handleCancelConfirmation = useCallback(() => {
    setShowConfirmationDialog(false);
  }, []);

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
      <Card variant="filled" className="h-full" padding="none">
        <div className="flex flex-col h-full">
          {/* Page header */}
          <div className="bg-blue-50 dark:bg-gray-700 p-2 flex items-center">
            <Text
              as="span"
              size="sm"
              weight="medium"
              className="text-blue-700 dark:text-blue-300"
            >
              Cover
            </Text>
          </div>

          {/* Cover content */}
          <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
            {/* Cover image */}
            <div className="w-full md:w-1/2 p-4">
              <div className="h-full rounded-lg overflow-hidden bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
                {storyDetails?.pages?.[0]?.imageUrl ? (
                  <Image
                    src={storyDetails.pages[0].imageUrl}
                    alt={`${bookTitle} Cover`}
                    className="max-h-full max-w-full object-contain bg-transparent"
                  />
                ) : (
                  <div className="w-full h-full min-h-[200px] flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                    <Text as="p" className="text-gray-500 dark:text-gray-400">
                      No cover image available
                    </Text>
                  </div>
                )}
              </div>
            </div>

            {/* Cover text */}
            <div className="p-6 md:w-1/2 overflow-y-auto flex flex-col items-center justify-center">
              <Heading
                as="h1"
                size="3xl"
                weight="bold"
                className="text-center text-blue-900 dark:text-blue-100 mb-4 break-words break-normal whitespace-pre-wrap"
              >
                {bookTitle}
              </Heading>
              <Text
                as="p"
                size="xl"
                className="text-center text-blue-700 dark:text-blue-300 break-words break-normal whitespace-pre-wrap"
              >
                A magical adventure with {childName}
              </Text>
            </div>
          </div>
        </div>
      </Card>
    );
  }, [storyDetails, bookTitle, childName]);

  // Function to render content pages
  const renderContentPage = useCallback((page: GeneratedPage) => {
    return (
      <Card variant="filled" className="h-full" padding="none">
        <div className="flex flex-col h-full">
          {/* Page header */}
          <div className="bg-blue-50 dark:bg-gray-700 p-2 flex items-center">
            <Text
              as="span"
              size="sm"
              weight="medium"
              className="text-blue-700 dark:text-blue-300"
            >
              Page {page.pageNumber}
            </Text>
          </div>

          {/* Page content */}
          <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
            {/* Page image */}
            {page.imageUrl && (
              <div className="w-full md:w-1/2 p-4">
                <div className="h-full rounded-lg overflow-hidden bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
                  <Image
                    src={page.imageUrl}
                    alt={`Page ${page.pageNumber} illustration`}
                    className="max-h-full max-w-full object-contain bg-transparent"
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
                    <Text
                      key={idx}
                      as="p"
                      className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap text-center"
                    >
                      {paragraph}
                    </Text>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </Card>
    );
  }, []);

  return (
    <>
      <Modal isOpen={true} onClose={handleOnClose} size="full">
        <ModalContent className="bg-gray-50 dark:bg-gray-900 max-w-5xl max-h-[95vh] my-2">
          <ModalHeader className="bg-white dark:bg-gray-800 px-6 py-4 border-b border-gray-200 dark:border-gray-700 rounded-t-lg">
            <div className="flex items-center justify-between w-full">
              <Button
                onClick={handleOnClose}
                variant="ghost"
                colorScheme="secondary"
                size="sm"
                isRound
                aria-label="Close preview"
                className="hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <X size={20} />
              </Button>
            </div>
          </ModalHeader>

          {/* Book content */}
          <ModalBody className="flex-1 flex flex-col p-6 md:p-8 overflow-y-auto bg-gray-50 dark:bg-gray-900">
            {/* Book page */}
            {storyDetails?.pages[currentPage] && (
              <div className="flex-1 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                {currentPage === 0
                  ? renderCoverPage()
                  : renderContentPage(storyDetails?.pages[currentPage])}
              </div>
            )}

            {/* Navigation controls - closer to book content */}
            <div className="flex items-center justify-center gap-4 mt-4">
              <Button
                onClick={handlePrevPage}
                disabled={currentPage === 0}
                variant="outline"
                colorScheme="secondary"
                size="md"
                leftIcon={<ChevronLeft size={18} />}
                aria-label="Previous page"
                className="shadow-sm hover:shadow-md transition-shadow"
              >
                <Text as="span" className="hidden sm:inline ml-1">
                  Previous
                </Text>
              </Button>

              <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <Text
                  as="span"
                  size="sm"
                  className="text-gray-600 dark:text-gray-400 font-medium"
                >
                  Page {currentPage + 1} of {storyDetails?.totalPageCount || 0}
                </Text>
              </div>

              <Button
                onClick={handleNextPage}
                disabled={currentPage === storyDetails?.totalPageCount! - 1}
                variant="outline"
                colorScheme="secondary"
                size="md"
                rightIcon={<ChevronRight size={18} />}
                aria-label="Next page"
                className="shadow-sm hover:shadow-md transition-shadow"
              >
                <Text as="span" className="hidden sm:inline mr-1">
                  Next
                </Text>
              </Button>
            </div>

            {/* Confirmation and action buttons - all in one row */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 mt-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-start">
                  <Checkbox
                    checked={isConfirmed}
                    onChange={(e) => setIsConfirmed(e.target.checked)}
                    label="I confirm that the text and selected images are correct and I want to complete this order"
                    size="md"
                    colorScheme="success"
                    className="text-sm leading-relaxed"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <Button
                    onClick={handleOnClose}
                    variant="outline"
                    colorScheme="secondary"
                    disabled={isSubmitting}
                    size="md"
                    className="px-6 py-2 font-medium"
                  >
                    <Text as="span" className="hidden sm:inline">
                      Return to Edit
                    </Text>
                    <Text as="span" className="sm:hidden">
                      Back
                    </Text>
                  </Button>

                  <Button
                    onClick={handleCompleteOrderClick}
                    disabled={isSubmitting || !isConfirmed}
                    variant="solid"
                    colorScheme="success"
                    isLoading={isSubmitting}
                    size="md"
                    className="px-6 py-2 font-medium shadow-sm hover:shadow-md transition-all"
                  >
                    <Text as="span" className="hidden sm:inline">
                      {isSubmitting ? "Processing..." : "Complete Order"}
                    </Text>
                    <Text as="span" className="sm:hidden">
                      {isSubmitting ? "..." : "Done"}
                    </Text>
                  </Button>
                </div>
              </div>
            </div>
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Confirmation Dialog */}
      <OrderCompletionConfirmDialog
        isOpen={showConfirmationDialog}
        onClose={handleCancelConfirmation}
        onConfirm={handleConfirmOrder}
        isLoading={isSubmitting}
      />
    </>
  );
};
