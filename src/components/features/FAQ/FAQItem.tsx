import { useState } from "react";
import { cn } from "../../../utils/cn";
import { Plus, Minus } from "lucide-react";
import { Card, CardBody, Button } from "../../ui";

export interface FAQItemProps {
  question: string;
  answer: string;
  isOpen?: boolean;
  onToggle?: () => void;
  className?: string;
}

export const FAQItem = ({
  question,
  answer,
  isOpen = false,
  onToggle,
  className,
}: FAQItemProps) => {
  const [isExpanded, setIsExpanded] = useState(isOpen);

  const handleToggle = () => {
    const newState = !isExpanded;
    setIsExpanded(newState);
    onToggle?.();
  };

  return (
    <Card
      variant="outline"
      className={cn(
        "border-b border-gray-200 dark:border-gray-700 rounded-none border-x-0 border-t-0",
        className
      )}
    >
      <CardBody className="p-0">
        <Button
          onClick={handleToggle}
          variant="ghost"
          fullWidth
          className="flex w-full items-center justify-between py-6 text-left hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors rounded-none"
          aria-expanded={isExpanded}
        >
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            {question}
          </h3>
          <div className="ml-4">
            <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center transition-transform duration-200">
              {isExpanded ? (
                <Minus className="h-5 w-5" />
              ) : (
                <Plus className="h-5 w-5" />
              )}
            </div>
          </div>
        </Button>
        <div
          className={cn(
            "transition-all duration-300 ease-in-out overflow-hidden px-6",
            isExpanded ? "max-h-96 pb-6" : "max-h-0"
          )}
        >
          <p className="text-gray-600 dark:text-gray-400">{answer}</p>
        </div>
      </CardBody>
    </Card>
  );
};
