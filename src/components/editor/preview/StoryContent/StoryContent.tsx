import React, { useCallback } from "react";
import { useSelector } from "react-redux";
import { Lock, Sparkles, AlertCircle } from "lucide-react";
import { PaymentService } from "../../../../services/http/payment.service";
import { CreateCheckoutSessionRequest } from "../../../../types/payment/CheckoutSession.type";
import { PaymentCurrencyEnum } from "../../../../enums/paymentCurrency.enum";
import { editorSelectors } from "../../../../store/editor/editor.selectors";
import StoryPreviewList from "./StoryPreviewList/StoryPreviewList";
import { GeneratedPageMap } from "../../../../store/editor/editor.types";
import { Card, CardBody, Button } from "../../../ui";
import { Text, Span } from "../../../ui/atoms/Text/Text";
import { Heading } from "../../../ui/atoms/Heading/Heading";

interface StoryContentProps {
  generatedPagesMap: GeneratedPageMap;
}

export const StoryContent: React.FC<StoryContentProps> = ({
  generatedPagesMap,
}) => {
  const isGenerationComplete = useSelector(
    editorSelectors.isGenerationComplete
  );
  const order = useSelector(editorSelectors.order);

  const handleUnlock = useCallback(async () => {
    if (!order?._id) return;

    const item: CreateCheckoutSessionRequest = {
      amount: 1,
      currency: PaymentCurrencyEnum.USD,
      orderId: order._id,
      bookTitle: order?.storyDetails?.title || "Adventure Book",
    };

    const response = await PaymentService.createCheckoutSession(item);

    if (!response.isSucceeded || !response.data) return;

    window.location.href = response.data.url;
  }, [order]);

  const generatedPages = Object.keys(generatedPagesMap).length;
  const generatedPagesValues = Object.values(generatedPagesMap);
  const totalPageCount = order?.storyDetails?.totalPageCount || 0;
  const remainingPages = Math.max(0, totalPageCount - generatedPages);

  return (
    <div className="space-y-8">
      <Card
        variant="filled"
        className="mb-4 bg-amber-50 dark:bg-amber-900/30 border-amber-200 dark:border-amber-700"
      >
        <CardBody className="p-3 flex items-center justify-between">
          <div className="flex items-center">
            <div className="bg-amber-100 dark:bg-amber-800 p-2 rounded-full mr-3">
              <Lock className="h-4 w-4 text-amber-600 dark:text-amber-300" />
            </div>
            <div>
              <Text
                as="p"
                className="text-amber-800 dark:text-amber-200 font-medium text-sm"
                weight="medium"
                size="sm"
              >
                Preview Mode
                <Span className="hidden sm:inline">
                  {" "}
                  - Unlock to access the full story
                </Span>
              </Text>
            </div>
          </div>
          <Button
            onClick={handleUnlock}
            disabled={!isGenerationComplete}
            variant="solid"
            colorScheme="warning"
            size="sm"
            leftIcon={<Sparkles className="h-3 w-3" />}
          >
            Unlock
          </Button>
        </CardBody>
      </Card>

      {/* Display existing content pages */}
      <StoryPreviewList contentPages={generatedPagesValues} />

      {/* Display locked/upcoming pages if in preview mode and there are remaining pages */}
      {remainingPages > 0 && (
        <>
          <div className="flex items-center justify-center my-8">
            <div className="h-px bg-gray-200 dark:bg-gray-700 w-1/3"></div>
            <Text
              as="div"
              className="mx-4 text-gray-400 dark:text-gray-500 text-[10px] sm:text-xs font-medium"
              size="xs"
              weight="medium"
            >
              Locked Content
            </Text>
            <div className="h-px bg-gray-200 dark:bg-gray-700 w-1/3"></div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {Array.from({ length: Math.min(remainingPages, 4) }).map(
              (_, idx) => {
                const pageNum = generatedPages + idx + 1;
                return (
                  <Card
                    key={`locked-${idx}`}
                    variant="elevated"
                    className="relative overflow-hidden filter blur-[2px]"
                  >
                    <div className="absolute inset-0 bg-white/50 dark:bg-gray-900/50 flex items-center justify-center z-10">
                      <div className="bg-amber-100 dark:bg-amber-800/80 p-3 rounded-full">
                        <Lock className="h-6 w-6 text-amber-600 dark:text-amber-300" />
                      </div>
                    </div>
                    <CardBody className="h-40 bg-gradient-to-r from-gray-200 to-gray-100 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
                      <div className="text-center">
                        <Heading
                          as="h3"
                          className="text-lg font-semibold text-gray-400 dark:text-gray-500 mb-1"
                          size="md"
                          weight="semibold"
                        >
                          Page {pageNum}
                        </Heading>
                        <Text
                          as="p"
                          className="text-gray-400 dark:text-gray-500 text-sm"
                          size="sm"
                        >
                          Unlock to reveal more of the story
                        </Text>
                      </div>
                    </CardBody>
                  </Card>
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
            <Button
              onClick={handleUnlock}
              disabled={!isGenerationComplete}
              variant="solid"
              colorScheme="warning"
              size="lg"
              leftIcon={<Sparkles className="h-5 w-5" />}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 mx-auto"
            >
              Unlock Full Story
            </Button>
          </div>
        </>
      )}
    </div>
  );
};
