import React from "react";
import { GenerationLimitStatus } from "../../types/stories/generateStoryCover.type";
import { AlertCircle, Clock, Sparkles } from "lucide-react";
import { Badge } from "./atoms/Badge";

interface GenerationLimitBadgeProps {
  limitStatus: GenerationLimitStatus | null;
  formatResetTime: (resetTime: string) => string;
  className?: string;
}

export const GenerationLimitBadge: React.FC<GenerationLimitBadgeProps> = ({
  limitStatus,
  formatResetTime,
  className = "",
}) => {
  if (!limitStatus) return null;

  const { attemptsRemaining, totalLimit, resetTime, canGenerate } = limitStatus;
  const percentageUsed = ((totalLimit - attemptsRemaining) / totalLimit) * 100;

  // Determine badge color scheme based on remaining attempts
  const getBadgeColorScheme = () => {
    if (!canGenerate) return "danger";
    if (attemptsRemaining <= 2) return "warning";
    if (attemptsRemaining <= 5) return "warning";
    return "success";
  };

  const getIcon = () => {
    if (!canGenerate) return <AlertCircle className="w-4 h-4" />;
    if (attemptsRemaining <= 2) return <Clock className="w-4 h-4" />;
    return <Sparkles className="w-4 h-4" />;
  };

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <div className="flex flex-col items-center gap-3">
        <Badge
          variant="subtle"
          colorScheme={getBadgeColorScheme()}
          size="md"
          className="flex items-center gap-2"
        >
          {getIcon()}
          <span>
            {attemptsRemaining}/{totalLimit} generations
          </span>
        </Badge>

        {/* Progress bar */}
        <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              !canGenerate
                ? "bg-red-500"
                : attemptsRemaining <= 2
                ? "bg-amber-500"
                : attemptsRemaining <= 5
                ? "bg-yellow-500"
                : "bg-green-500"
            }`}
            style={{ width: `${100 - percentageUsed}%` }}
          />
        </div>
      </div>

      {/* Reset text below the badge */}
      {!canGenerate && (
        <div className="text-xs text-gray-600">
          Resets {formatResetTime(resetTime)}
        </div>
      )}
    </div>
  );
};
