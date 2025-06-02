import React from "react";
import { useBookPurchase } from "../../../hooks/useBookPurchase";
import { Card, CardBody, Button, Span } from "../../ui";

export const PreviewModeBanner: React.FC = () => {
  const { handlePurchase, isGenerationComplete } = useBookPurchase();

  return (
    <Card
      variant="filled"
      className="mt-4 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800"
    >
      <CardBody className="p-3">
        <div className="flex items-center flex-col md:flex-row">
          <Span
            className="text-amber-600 dark:text-amber-400 text-center md:text-left mb-2 md:mb-0"
            weight="medium"
            size="sm"
          >
            Enjoying the story? Support us by purchasing the full version!
          </Span>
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
  );
};
