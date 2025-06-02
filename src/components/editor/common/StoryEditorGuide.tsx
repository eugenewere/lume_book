import React from "react";
import { Card, CardBody } from "../../ui";

interface StepProps {
  number: number;
  title: string;
  description: string;
}

const Step: React.FC<StepProps> = ({ number, title, description }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center justify-center w-7 h-7 rounded-full bg-primary-600 text-white font-bold text-sm">
        {number}
      </div>
      <h3 className="font-semibold text-center text-gray-800 dark:text-white text-sm mt-3 mb-1">
        {title}
      </h3>
      <p className="text-center text-gray-600 dark:text-gray-300 text-xs">
        {description}
      </p>
    </div>
  );
};

export const StoryEditorGuide: React.FC = () => {
  return (
    <Card variant="outline" className="w-full">
      <CardBody className="py-5 px-4">
        <h2
          id="story-editor-guide-title"
          className="text-base font-medium text-center mb-5 text-gray-700 dark:text-gray-200"
        >
          How to create your story
        </h2>

        {/* Desktop view */}
        <div className="hidden md:grid grid-cols-5 items-center">
          <div className="col-span-1 flex justify-center" role="listitem">
            <Step
              number={1}
              title="Edit story text"
              description="Personalize the story with your own text"
            />
          </div>

          <div className="col-span-1 flex items-center justify-center">
            <div
              className="w-full h-[1px] bg-gray-300 dark:bg-gray-600 self-center"
              aria-hidden="true"
            ></div>
          </div>

          <div className="col-span-1 flex justify-center" role="listitem">
            <Step
              number={2}
              title="Preview book"
              description="See how your story will look"
            />
          </div>

          <div className="col-span-1 flex items-center justify-center">
            <div
              className="w-full h-[1px] bg-gray-300 dark:bg-gray-600 self-center"
              aria-hidden="true"
            ></div>
          </div>

          <div className="col-span-1 flex justify-center" role="listitem">
            <Step
              number={3}
              title="Confirm"
              description="Approve and finalize your story"
            />
          </div>
        </div>

        {/* Mobile view */}
        <div className="md:hidden flex flex-col items-center space-y-8">
          <div role="listitem" className="w-full flex justify-center">
            <Step
              number={1}
              title="Edit story text"
              description="Personalize the story with your own text"
            />
          </div>

          <div
            className="h-8 flex items-center justify-center"
            aria-hidden="true"
          >
            <div className="h-full w-[1px] bg-gray-300 dark:bg-gray-600"></div>
          </div>

          <div role="listitem" className="w-full flex justify-center">
            <Step
              number={2}
              title="Preview book"
              description="See how your story will look"
            />
          </div>

          <div
            className="h-8 flex items-center justify-center"
            aria-hidden="true"
          >
            <div className="h-full w-[1px] bg-gray-300 dark:bg-gray-600"></div>
          </div>

          <div role="listitem" className="w-full flex justify-center">
            <Step
              number={3}
              title="Confirm"
              description="Approve and finalize your story"
            />
          </div>
        </div>
      </CardBody>
    </Card>
  );
};
