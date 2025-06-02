import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardBody, Button } from "../../ui";

interface EditorErrorProps {
  errorMessage: string;
}

export const EditorError: React.FC<EditorErrorProps> = ({ errorMessage }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-blue-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-[calc(100vh-10rem)]">
        <Card
          variant="filled"
          className="text-center bg-red-50 dark:bg-red-900/20 max-w-md"
        >
          <CardBody className="p-8">
            <h2 className="text-xl font-semibold text-red-700 dark:text-red-400 mb-2">
              Something went wrong
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              {errorMessage}
            </p>
            <Button
              onClick={() => navigate("/")}
              variant="solid"
              colorScheme="primary"
            >
              Return Home
            </Button>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};
