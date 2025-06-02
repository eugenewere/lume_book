import { useState, useRef, useEffect } from "react";
import { cn } from "../../../utils/cn";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { Card, CardBody, H3, Paragraph } from "../../ui";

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
  const [height, setHeight] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsExpanded(isOpen);
  }, [isOpen]);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isExpanded ? contentRef.current.scrollHeight : 0);
    }
  }, [isExpanded, answer]);

  const handleToggle = () => {
    const newState = !isExpanded;
    setIsExpanded(newState);
    onToggle?.();
  };

  return (
    <Card
      variant="filled"
      className={cn(
        "group overflow-hidden transition-all duration-500 ease-out",
        "bg-gradient-to-br from-gray-900/40 to-black/20 backdrop-blur-md",
        "border border-gray-800/40 hover:border-gray-700/60",
        isExpanded && "ring-2 ring-primary-500/20 border-primary-500/30",
        "hover:shadow-lg hover:shadow-black/20",
        className
      )}
    >
      <CardBody className="p-0 relative">
        {/* Enhanced glassmorphism overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/[0.02] to-transparent opacity-50 pointer-events-none" />

        {/* Question button with improved styling */}
        <button
          onClick={handleToggle}
          className={cn(
            "w-full flex items-center justify-between p-6 md:p-8 text-left",
            "transition-all duration-300 ease-out group-hover:bg-white/[0.02]",
            "focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:ring-inset",
            isExpanded && "bg-gradient-to-r from-primary-500/5 to-transparent"
          )}
          aria-expanded={isExpanded}
          aria-controls={`faq-answer-${question.slice(0, 20)}`}
        >
          <div className="flex items-start gap-4 flex-1">
            {/* Question icon */}
            <div
              className={cn(
                "flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
                "bg-gradient-to-br from-primary-500/20 to-blue-500/20 border border-primary-500/30",
                isExpanded &&
                  "bg-gradient-to-br from-primary-500/40 to-blue-500/40 scale-110",
                "group-hover:scale-105"
              )}
            >
              <HelpCircle
                className={cn(
                  "w-5 h-5 transition-colors duration-300",
                  isExpanded ? "text-primary-300" : "text-primary-400"
                )}
              />
            </div>

            {/* Question text */}
            <H3
              size="lg"
              weight="semibold"
              className={cn(
                "transition-colors duration-300 leading-tight",
                isExpanded
                  ? "text-white"
                  : "text-gray-200 group-hover:text-white"
              )}
            >
              {question}
            </H3>
          </div>

          {/* Enhanced toggle button */}
          <div
            className={cn(
              "flex-shrink-0 ml-4 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
              "bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700",
              "group-hover:scale-105 group-hover:shadow-lg",
              isExpanded &&
                "bg-gradient-to-br from-primary-600 to-blue-600 border-primary-500 rotate-180"
            )}
          >
            {isExpanded ? (
              <Minus className="w-5 h-5 text-white transition-transform duration-300" />
            ) : (
              <Plus className="w-5 h-5 text-gray-300 group-hover:text-white transition-colors duration-300" />
            )}
          </div>
        </button>

        {/* Enhanced collapsible content */}
        <div
          className="overflow-hidden transition-all duration-500 ease-out"
          style={{ height: `${height}px` }}
          id={`faq-answer-${question.slice(0, 20)}`}
          role="region"
          aria-labelledby={`faq-question-${question.slice(0, 20)}`}
        >
          <div
            ref={contentRef}
            className={cn(
              "px-6 md:px-8 pb-6 md:pb-8",
              "transform transition-all duration-500 ease-out",
              isExpanded
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0"
            )}
          >
            {/* Content separator */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-6"></div>

            {/* Answer content with enhanced styling */}
            <div className="ml-14">
              {" "}
              {/* Align with question text */}
              <div
                className={cn(
                  "prose prose-gray max-w-none",
                  "transition-all duration-300",
                  isExpanded && "text-gray-300"
                )}
              >
                <Paragraph
                  size="lg"
                  variant="muted"
                  className={cn(
                    "leading-relaxed whitespace-pre-line",
                    isExpanded && "text-gray-300"
                  )}
                >
                  {answer}
                </Paragraph>
              </div>
              {/* Helpful indicator */}
              <div className="mt-6 pt-4 border-t border-gray-800/50">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                  <span>Was this helpful?</span>
                  <div className="flex gap-2 ml-2">
                    <button className="px-2 py-1 text-xs bg-gray-800/50 hover:bg-gray-700/50 rounded transition-colors duration-200">
                      👍 Yes
                    </button>
                    <button className="px-2 py-1 text-xs bg-gray-800/50 hover:bg-gray-700/50 rounded transition-colors duration-200">
                      👎 No
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle glow effect when expanded */}
        {isExpanded && (
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 via-transparent to-blue-500/5 pointer-events-none rounded-lg"></div>
        )}
      </CardBody>
    </Card>
  );
};
