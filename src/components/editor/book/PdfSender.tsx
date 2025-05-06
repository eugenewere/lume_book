import React, { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { pdfApiService } from "../../../services/http/pdf.service";

interface PdfSenderProps {
  sessionId: string | null;
}

export const PdfSender: React.FC<PdfSenderProps> = ({ sessionId }) => {
  const navigate = useNavigate();
  const [status, setStatus] = useState<
    "idle" | "generating" | "success" | "error"
  >("idle");

  const handleSendPdf = useCallback(async () => {
    if (!sessionId) return;

    setStatus("generating");
    const response = await pdfApiService.generateFromSessionId(sessionId);

    if (!response.isSucceeded) {
      setStatus("error");

      setTimeout(() => {
        setStatus("idle");
      }, 5000);

      return;
    }

    setStatus("success");

    setTimeout(() => {
      navigate("/order-complete");
    }, 3000);
  }, [sessionId, navigate]);

  // Button content based on status
  const getButtonContent = () => {
    switch (status) {
      case "generating":
        return (
          <>
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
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
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            <span>Sending PDF...</span>
          </>
        );
      case "success":
        return (
          <>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-4 h-4 mr-2"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                clipRule="evenodd"
              />
            </svg>
            <span>Email Sent!</span>
          </>
        );
      case "error":
        return (
          <>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-4 h-4 mr-2 text-current"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
                clipRule="evenodd"
              />
            </svg>
            <span>Error! Try Again</span>
          </>
        );
      default:
        return (
          <>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path d="M3 4a2 2 0 00-2 2v1.161l8.441 4.221a1.25 1.25 0 001.118 0L19 7.162V6a2 2 0 00-2-2H3z" />
              <path d="M19 8.839l-7.77 3.885a2.75 2.75 0 01-2.46 0L1 8.839V14a2 2 0 002 2h14a2 2 0 002-2V8.839z" />
            </svg>
            <span>Email Me PDF</span>
          </>
        );
    }
  };

  // Button styling based on status
  const getButtonStyles = () => {
    const baseStyles =
      "flex items-center gap-2 px-4 py-2 rounded-md transition-colors";

    switch (status) {
      case "generating":
        return `${baseStyles} bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 opacity-75 cursor-wait`;
      case "success":
        return `${baseStyles} bg-green-200 text-green-800 dark:bg-green-800/50 dark:text-green-200`;
      case "error":
        return `${baseStyles} bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300`;
      default:
        return `${baseStyles} bg-green-100 hover:bg-green-200 dark:bg-green-900/30 dark:hover:bg-green-800/50 text-green-700 dark:text-green-300`;
    }
  };

  return (
    <button
      onClick={handleSendPdf}
      disabled={status === "generating" || !sessionId}
      className={getButtonStyles()}
      aria-label="Send PDF via email"
    >
      {getButtonContent()}
    </button>
  );
};
