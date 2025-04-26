import React from "react";

interface GeneratingLoaderProps {
  childName?: string;
}

export const GeneratingLoader: React.FC<GeneratingLoaderProps> = ({
  childName,
}) => {
  return (
    <div className="aspect-[4/5] flex flex-col items-center justify-center bg-slate-700/40 p-8">
      <div className="w-20 h-20 rounded-full bg-primary-600/20 p-3 mb-6 flex items-center justify-center">
        <svg
          className="w-12 h-12 text-primary-600 animate-spin"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      </div>
      <h3 className="text-xl font-bold text-white mb-3">Creating Magic...</h3>
      <p className="text-center text-slate-300">
        Our AI is generating personalized book covers with{" "}
        {childName ? `${childName}'s` : "your child's"} image.
      </p>
      <p className="text-center text-slate-400 text-sm mt-2">
        This may take a few moments.
      </p>
    </div>
  );
};
