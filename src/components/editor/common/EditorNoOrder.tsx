import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardBody, Button } from "../../ui";

export const EditorNoOrder: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-blue-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-[calc(100vh-10rem)]">
        <Card variant="elevated" className="text-center max-w-md">
          <CardBody className="p-8">
            <p className="text-gray-700 dark:text-gray-300">
              No story data available. Please return to the home page.
            </p>
            <Button
              onClick={() => navigate("/")}
              variant="solid"
              colorScheme="primary"
              className="mt-4"
            >
              Return Home
            </Button>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};
