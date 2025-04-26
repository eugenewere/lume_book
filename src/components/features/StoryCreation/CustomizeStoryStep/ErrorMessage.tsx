import React from "react";
import { AlertTriangle } from "lucide-react";

interface ErrorMessageProps {
  message: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <div className="mb-6 bg-red-500/20 border border-red-500/40 rounded-lg p-4 flex items-start">
      <AlertTriangle
        className="text-red-400 mr-3 flex-shrink-0 mt-0.5"
        size={20}
      />
      <div>
        <p className="text-white font-medium mb-1">Error Generating Cover</p>
        <p className="text-red-200 text-sm">{message}</p>
      </div>
    </div>
  );
};
