import React from "react";
import { H3, Paragraph } from "../../../ui";

export const PricingTierHeader: React.FC = () => {
  return (
    <div className="text-center space-y-3">
      <H3 size="xl" weight="bold" variant="default">
        🎁 Pick Your Perfect Book
      </H3>
      <Paragraph size="md" variant="muted" className="max-w-xl mx-auto">
        How would you like to treasure your child's magical adventure?
      </Paragraph>
    </div>
  );
};
