import React from "react";
import { Button } from "../../ui";
import { ArrowRight, Sparkles } from "lucide-react";

interface FloatingActionButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  onClick,
  disabled = false,
  isLoading = false,
  children,
  className = "",
}) => {
  return (
    <div className={`fixed bottom-0 left-0 right-0 z-50 ${className}`}>
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-100/80 via-blue-50/60 to-transparent dark:from-gray-800/80 dark:via-gray-900/60 dark:to-transparent backdrop-blur-sm"></div>

      {/* Centered button container */}
      <div className="relative flex justify-center py-6 px-4">
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 rounded-full blur opacity-60 animate-pulse"></div>

          {/* Main button */}
          <Button
            onClick={onClick}
            disabled={disabled}
            isLoading={isLoading}
            variant="solid"
            colorScheme="primary"
            size="lg"
            className="relative bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 hover:from-blue-600 hover:via-cyan-600 hover:to-blue-700 text-white shadow-2xl transform hover:scale-105 transition-all duration-300 py-4 px-8 rounded-full font-bold text-lg border-2 border-white/20"
            rightIcon={<ArrowRight className="h-6 w-6 ml-2" />}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 animate-pulse" />
              {children}
            </div>
          </Button>

          {/* Floating sparkles */}
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-cyan-300 rounded-full animate-bounce opacity-80"></div>
          <div
            className="absolute -bottom-1 -left-1 w-3 h-3 bg-blue-300 rounded-full animate-bounce opacity-60"
            style={{ animationDelay: "0.5s" }}
          ></div>
        </div>
      </div>
    </div>
  );
};
