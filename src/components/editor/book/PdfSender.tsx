import React, { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { pdfApiService } from "../../../services/http/pdf.service";
import { Button } from "../../ui";
import { Mail, Check, X } from "lucide-react";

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

  // Button props based on status
  const getButtonProps = () => {
    switch (status) {
      case "generating":
        return {
          colorScheme: "primary" as const,
          isLoading: true,
          loadingText: "Sending PDF...",
          disabled: true,
        };
      case "success":
        return {
          colorScheme: "success" as const,
          leftIcon: <Check size={16} />,
          children: "Email Sent!",
          disabled: true,
        };
      case "error":
        return {
          colorScheme: "danger" as const,
          leftIcon: <X size={16} />,
          children: "Error! Try Again",
        };
      default:
        return {
          colorScheme: "success" as const,
          leftIcon: <Mail size={16} />,
          children: "Email Me PDF",
        };
    }
  };

  const buttonProps = getButtonProps();

  return (
    <Button
      onClick={handleSendPdf}
      disabled={status === "generating" || !sessionId}
      variant="solid"
      size="md"
      aria-label="Send PDF via email"
      {...buttonProps}
    />
  );
};
