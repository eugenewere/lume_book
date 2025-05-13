import React, { useState, useEffect, ReactNode } from "react";
import { X } from "lucide-react";
import { useScrollLock } from "../../../hooks/useScrollLock";
import { useIsMounted } from "../../../hooks/useIsMounted";

interface ModalBaseProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  maxWidth?: string;
  height?: string;
  isTransitioning?: boolean;
}

export const ModalBase: React.FC<ModalBaseProps> = ({
  isOpen,
  onClose,
  children,
  maxWidth = "max-w-3xl",
  height = "h-[85vh]",
  isTransitioning = false,
}) => {
  const isMounted = useIsMounted();
  useScrollLock(isOpen);
  const [isAnimating, setIsAnimating] = useState(false);

  // Handle animation timing
  useEffect(() => {
    if (isOpen && isMounted && !isAnimating) {
      // Use requestAnimationFrame to ensure DOM is painted before transition
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsAnimating(true);
        });
      });
    } else if (!isOpen) {
      setIsAnimating(false);
    }
  }, [isOpen, isMounted, isAnimating]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-300 ${
        isOpen ? "backdrop-blur-sm" : "backdrop-blur-none pointer-events-none"
      }`}
    >
      {/* Backdrop overlay */}
      <div
        className={`absolute inset-0 bg-black transition-opacity duration-300 ${
          isOpen && isAnimating ? "bg-opacity-60" : "bg-opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Modal container */}
      <div
        className={`relative z-10 ${height} w-full ${maxWidth} overflow-hidden rounded-lg bg-[#1e2635] shadow-2xl transition-all duration-300 ${
          isOpen && isAnimating
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 translate-y-8"
        }`}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1 text-gray-400 hover:bg-gray-800 hover:text-white transition-colors z-20"
          aria-label="Close"
        >
          <X size={24} />
        </button>

        {/* Modal content with transitions */}
        <div
          className={`h-full w-full transition-opacity duration-300 ${
            isTransitioning ? "opacity-0" : "opacity-100"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
