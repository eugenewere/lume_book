import React from "react";
import { Card, CardBody, Span } from "../../ui";

export const PreviewModeBanner: React.FC = () => {
  return (
    <Card
      variant="filled"
      className="mt-4 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800"
    >
      <CardBody className="p-3">
        <div className="flex items-center justify-center">
          <Span
            className="text-amber-600 dark:text-amber-400 text-center"
            weight="medium"
            size="sm"
          >
            Enjoying the story? Support us by purchasing the full version!
          </Span>
        </div>
      </CardBody>
    </Card>
  );
};
