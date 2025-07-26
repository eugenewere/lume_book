import React from "react";
import { Check } from "lucide-react";
import { BookCreationStepEnum } from "../../../enums/bookCreationFlow.enum";

interface StoryProgressStepsIndicatorProps {
  currentStep: BookCreationStepEnum | undefined;
}

const getStepProgress = (step?: BookCreationStepEnum): number => {
  const steps = [
    BookCreationStepEnum.CHILD_PROFILE,
    BookCreationStepEnum.AUTH,
    BookCreationStepEnum.PHOTO_UPLOAD,
    BookCreationStepEnum.STORY_SELECTION,
    BookCreationStepEnum.STORY_PREVIEW,
    BookCreationStepEnum.CHOOSING_PRICING_TIER,
    BookCreationStepEnum.CUSTOMIZE_STORY,
  ];

  if (!step) return 0;
  const currentIndex = steps.indexOf(step);
  return currentIndex >= 0 ? ((currentIndex + 1) / steps.length) * 100 : 0;
};

const STEP_CONFIG = [
  { step: BookCreationStepEnum.CHILD_PROFILE, icon: "👤", label: "Profile" },
  { step: BookCreationStepEnum.AUTH, icon: "🔐", label: "Verify" },
  { step: BookCreationStepEnum.PHOTO_UPLOAD, icon: "📸", label: "Photo" },
  { step: BookCreationStepEnum.STORY_SELECTION, icon: "📚", label: "Story" },
  { step: BookCreationStepEnum.STORY_PREVIEW, icon: "👀", label: "Preview" },
  {
    step: BookCreationStepEnum.CHOOSING_PRICING_TIER,
    icon: "🎁",
    label: "Format",
  },
  { step: BookCreationStepEnum.CUSTOMIZE_STORY, icon: "🎨", label: "Create" },
];

export const StoryProgressStepsIndicator: React.FC<
  StoryProgressStepsIndicatorProps
> = ({ currentStep }) => {
  // Return null if no current step is provided
  if (!currentStep) {
    return null;
  }

  const currentProgress = getStepProgress(currentStep);
  const currentStepNumber = Math.ceil((currentProgress / 100) * 7);

  return (
    <div className="px-4 sm:px-6 py-3 bg-gray-50/50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-700">
      {/* Stepper */}
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        {STEP_CONFIG.map((stepInfo, index) => {
          const isCurrentStep = currentStep === stepInfo.step;
          const isCompleted = currentProgress > (index / 7) * 100;
          const isActive = isCurrentStep || isCompleted;

          return (
            <div key={stepInfo.step} className="flex items-center">
              {/* Step Circle */}
              <div className="flex flex-col items-center">
                <div
                  className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300
                    ${
                      isCurrentStep
                        ? "bg-primary-500 text-white shadow-md shadow-primary-500/30 scale-110"
                        : isCompleted
                        ? "bg-green-500 text-white shadow-sm"
                        : "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400"
                    }
                  `}
                >
                  {isCompleted && !isCurrentStep ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <span className="text-xs">{stepInfo.icon}</span>
                  )}
                </div>

                {/* Step Label - Hidden on mobile */}
                <span
                  className={`
                    text-xs mt-1 font-medium transition-colors duration-300 hidden sm:block
                    ${
                      isActive
                        ? "text-primary-600 dark:text-primary-400"
                        : "text-gray-400 dark:text-gray-500"
                    }
                  `}
                >
                  {stepInfo.label}
                </span>
              </div>

              {/* Connection Line */}
              {index < STEP_CONFIG.length - 1 && (
                <div
                  className={`
                    flex-1 h-0.5 mx-2 transition-colors duration-300
                    ${
                      isCompleted
                        ? "bg-green-400"
                        : "bg-gray-200 dark:bg-gray-700"
                    }
                  `}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
