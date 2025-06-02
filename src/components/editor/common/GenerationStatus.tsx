import React from "react";
import { Card, CardBody, Spinner } from "../../ui";
import { Check } from "lucide-react";

interface GenerationStatusProps {
  isGenerating: boolean;
  isGenerationComplete: boolean;
  type: string;
}

export const GenerationStatus: React.FC<GenerationStatusProps> = ({
  isGenerating,
  isGenerationComplete,
  type,
}) => {
  console.log("isGenerating", isGenerating);
  console.log("isGenerationComplete", isGenerationComplete);
  if (isGenerating && !isGenerationComplete) {
    return (
      <Card
        variant="filled"
        className="mb-4 bg-blue-100 dark:bg-blue-900 border-blue-200 dark:border-blue-800"
      >
        <CardBody className="p-4">
          <div className="text-center font-medium flex items-center justify-center text-blue-800 dark:text-blue-100">
            <Spinner size="sm" colorScheme="primary" className="mr-3" />
            Creating your {type} story... Please wait
          </div>
        </CardBody>
      </Card>
    );
  }

  if (isGenerationComplete) {
    return (
      <Card
        variant="filled"
        className="mb-4 bg-green-100 dark:bg-green-900 border-green-200 dark:border-green-800"
      >
        <CardBody className="p-4">
          <div className="text-center font-medium flex items-center justify-center text-green-800 dark:text-green-100">
            <Check className="-ml-1 mr-3 h-5 w-5 text-green-600 dark:text-green-300" />
            Story generation complete!
          </div>
        </CardBody>
      </Card>
    );
  }

  return null;
};
