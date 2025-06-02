import React from "react";
import { Button, Card, CardBody, H3, Paragraph } from "../../../ui";

interface EmptyStateComponentProps {
  childName: string;
  onReset: () => void;
}

export const EmptyStateComponent: React.FC<EmptyStateComponentProps> = ({
  childName,
  onReset,
}) => {
  return (
    <Card variant="filled" className="bg-slate-700/30 border-slate-600/30 mt-8">
      <CardBody className="text-center py-8">
        <div className="flex flex-col items-center">
          <div className="bg-amber-300/20 p-4 rounded-full mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-amber-300"
            >
              <path d="M2 6h4"></path>
              <path d="M2 10h4"></path>
              <path d="M2 14h4"></path>
              <path d="M2 18h4"></path>
              <rect x="8" y="6" width="12" height="12" rx="2"></rect>
            </svg>
          </div>
          <H3 size="xl" weight="bold" variant="default" className="mb-3">
            More stories coming soon!
          </H3>
          <Paragraph size="md" variant="muted" className="mb-2">
            We're currently working on new adventures for this category.
          </Paragraph>
          <Paragraph size="sm" variant="muted" className="mb-5">
            Our team of storytellers and illustrators is creating magical new
            books to inspire {childName}.
          </Paragraph>
          <Button
            onClick={onReset}
            variant="solid"
            colorScheme="primary"
            className="mt-2"
          >
            View All Available Stories
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};
