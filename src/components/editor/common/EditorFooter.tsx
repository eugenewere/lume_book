import React from "react";
import { Button } from "../../ui";
import { ArrowUp } from "lucide-react";

export const EditorFooter: React.FC = () => {
  return (
    <>
      {/* Gradient transition to footer */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black via-black/60 to-transparent dark:from-black dark:via-black/80 dark:to-transparent pointer-events-none" />

      {/* Footer Actions */}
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
