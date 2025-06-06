import React from "react";
import { H3, Paragraph } from "../../../ui";

export const PricingTierHeader: React.FC = () => {
  return (
    <div className="text-center space-y-3">
      <H3 size="xl" weight="bold" variant="default">
        Choose Your Book Format
      </H3>
      <Paragraph size="md" variant="muted" className="max-w-xl mx-auto">
        Select how you'd like to receive your personalized story
      </Paragraph>
    </div>
  );
};
