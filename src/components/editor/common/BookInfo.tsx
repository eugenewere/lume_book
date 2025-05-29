import React, { useCallback } from "react";
import { useSelector } from "react-redux";
import { BookCover } from "./BookCover";
import { GeneratedPage } from "../../../models/order.model";
import { editorSelectors } from "../../../store/editor/editor.selectors";
import { PaymentService } from "../../../services/http/payment.service";
import { CreateCheckoutSessionRequest } from "../../../types/payment/CheckoutSession.type";
import { PaymentCurrencyEnum } from "../../../enums/paymentCurrency.enum";
import { ExternalLink } from "../../ui/icons";
import { CompleteOrderButton } from "../utils";
import { Card, CardBody, Button } from "../../ui";

interface BookInfoProps {}

export const BookInfo: React.FC<BookInfoProps> = ({}) => {
  const order = useSelector(editorSelectors.order);
  const isPreviewMode = useSelector(editorSelectors.isPreviewMode);
  const isGenerationComplete = useSelector(
    editorSelectors.isGenerationComplete
  );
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
    <Card variant="elevated" className="mb-8">
      <CardBody className="p-6">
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
                  <Button
                    variant="solid"
                    colorScheme="primary"
                    size="xs"
                    isRound
                    className="absolute -bottom-1 -right-1 h-6 w-6 p-0"
                    onClick={() => window.open(childImageUrl, "_blank")}
                    title="View original photo"
                    aria-label="View original photo"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Button>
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
                {isPaid && <CompleteOrderButton />}
              </div>

              {/* Purchase banner (only for preview mode) */}
              {!isPaid && (
                <Card
                  variant="filled"
                  className="mt-4 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800"
                >
                  <CardBody className="p-3">
                    <div className="flex items-center flex-col md:flex-row">
                      <span className="text-amber-600 dark:text-amber-400 font-medium text-sm text-center md:text-left mb-2 md:mb-0">
                        Enjoying the story? Support us by purchasing the full
                        version!
                      </span>
                      <Button
                        onClick={handlePurchase}
                        disabled={!isGenerationComplete}
                        variant="solid"
                        colorScheme="warning"
                        size="sm"
                        className="md:ml-auto"
                      >
                        Purchase
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              )}
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};
