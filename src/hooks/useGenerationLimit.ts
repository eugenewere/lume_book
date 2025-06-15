import { useState, useEffect, useCallback } from "react";
import { storiesApiService } from "../services/http/stories.service";
import { GenerationLimitStatus } from "../types/stories/generateStoryCover.type";
import { useToast } from "./useToast";
import { formatResetTime } from "../utils/format.utils";

export const useGenerationLimit = () => {
  const [limitStatus, setLimitStatus] = useState<GenerationLimitStatus | null>(
    null
  );
  const { warning, error: showError } = useToast();

  const fetchLimitStatus = useCallback(async () => {
    const status = await storiesApiService.getGenerationLimitStatus();
    if (status) {
      setLimitStatus(status);
    }
  }, []);

  const updateLimitStatus = useCallback(
    (newStatus: GenerationLimitStatus) => {
      setLimitStatus(newStatus);

      // Show warning when approaching limit
      if (newStatus.attemptsRemaining <= 2 && newStatus.attemptsRemaining > 0) {
        warning(
          `You have ${newStatus.attemptsRemaining} cover generation attempts remaining this hour`
        );
      }

      // Show error when limit reached
      if (newStatus.attemptsRemaining === 0) {
        const formattedTime = formatResetTime(newStatus.resetTime);
        showError(`Hourly generation limit reached. Resets ${formattedTime}`);
      }
    },
    [warning, showError]
  );

  useEffect(() => {
    fetchLimitStatus();
  }, [fetchLimitStatus]);

  return {
    limitStatus,
    fetchLimitStatus,
    updateLimitStatus,
    formatResetTime,
    canGenerate: limitStatus?.canGenerate ?? true,
    attemptsRemaining: limitStatus?.attemptsRemaining ?? 10,
  };
};
