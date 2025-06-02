import React from "react";
import { Button } from "../../ui";
import { ArrowUp } from "lucide-react";

export const EditorFooter: React.FC = () => {
  return (
    <>
      <div className="absolute bottom-0 left-0 right-0 flex justify-center pb-6">
        <Button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          variant="solid"
          colorScheme="primary"
          leftIcon={<ArrowUp size={20} />}
          className="shadow-lg hover:shadow-primary-500/20"
        >
          Back to Top
        </Button>
      </div>
    </>
  );
};
