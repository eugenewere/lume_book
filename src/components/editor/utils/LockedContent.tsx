import React from "react";
import { Lock, Sparkles } from "lucide-react";
import { Card, CardBody, Button } from "../../ui";

interface LockedContentProps {
  onUnlock?: () => void;
}

export const LockedContent: React.FC<LockedContentProps> = ({ onUnlock }) => {
  return (
    <Card
      variant="elevated"
      className="bg-white bg-opacity-90 max-w-md mx-auto my-8"
    >
      <CardBody className="flex flex-col items-center justify-center p-8 text-center">
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-full bg-amber-100 flex items-center justify-center">
            <Lock className="h-10 w-10 text-amber-600" />
          </div>
          <div className="absolute -top-2 -right-2">
            <Sparkles className="h-6 w-6 text-amber-500" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Preview Mode Active
        </h2>

        <p className="text-gray-600 mb-6">
          Unlock the full story to read it with your child tonight!
        </p>

        <Button
          onClick={onUnlock}
          variant="solid"
          colorScheme="warning"
          size="lg"
          className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700"
        >
          Unlock Full Story
        </Button>
      </CardBody>
    </Card>
  );
};
