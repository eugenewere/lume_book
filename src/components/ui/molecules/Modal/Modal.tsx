import React, { forwardRef, useEffect, useRef, HTMLAttributes } from "react";
import { cn } from "../../../../utils/cn";
import { Size, BaseComponentProps } from "../../types";
import { X } from "lucide-react";
import { Button } from "../../atoms/Button";
import { useScrollLock } from "../../../../hooks/useScrollLock";

export interface ModalProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children">,
    BaseComponentProps {
  isOpen: boolean;
  onClose: () => void;
  size?: Size | "full";
  placement?: "center" | "top" | "bottom";
  closeOnOverlayClick?: boolean;
  closeOnEsc?: boolean;
  showCloseButton?: boolean;
  preventScroll?: boolean;
  initialFocusRef?: React.RefObject<HTMLElement>;
  finalFocusRef?: React.RefObject<HTMLElement>;
  children:
    | React.ReactNode
    | ((props: { onClose: () => void }) => React.ReactNode);
}

export interface ModalOverlayProps
  extends HTMLAttributes<HTMLDivElement>,
    BaseComponentProps {
  blur?: boolean;
}

export interface ModalContentProps
  extends HTMLAttributes<HTMLDivElement>,
    BaseComponentProps {
  size?: Size | "full";
  placement?: "center" | "top" | "bottom";
}

export interface ModalHeaderProps
  extends HTMLAttributes<HTMLDivElement>,
    BaseComponentProps {
  onClose?: () => void;
  showCloseButton?: boolean;
}

export interface ModalBodyProps
  extends HTMLAttributes<HTMLDivElement>,
    BaseComponentProps {
  padding?: Size;
}

export interface ModalFooterProps
  extends HTMLAttributes<HTMLDivElement>,
    BaseComponentProps {
  justify?: "start" | "center" | "end" | "between";
}

const sizeClasses = {
  xs: "max-w-xs",
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-[98%] lg:max-w-[50%] ",
  full: "max-w-full mx-4",
};

const placementClasses = {
  center: "items-center justify-center",
  top: "items-start justify-center pt-16",
  bottom: "items-end justify-center pb-16",
};

export const ModalOverlay = forwardRef<HTMLDivElement, ModalOverlayProps>(
  ({ className, blur = true, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "fixed inset-0 z-40 bg-black/50 transition-opacity duration-200",
          blur && "backdrop-blur-sm",
          className
        )}
        {...props}
      />
    );
  }
);

export const ModalContent = forwardRef<HTMLDivElement, ModalContentProps>(
  (
    { className, size = "md", placement = "center", children, ...props },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative z-50 w-full",
          sizeClasses[size],
          "bg-white dark:bg-gray-800",
          "rounded-lg shadow-xl",
          "max-h-[90vh]",
          "animate-in fade-in-0 zoom-in-95 duration-200",
          className
        )}
        role="dialog"
        aria-modal="true"
        {...props}
      >
        {children}
      </div>
    );
  }
);

export const ModalHeader = forwardRef<HTMLDivElement, ModalHeaderProps>(
  ({ className, onClose, showCloseButton = true, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center justify-between",
          "px-6 py-4",
          "border-b border-gray-200 dark:border-gray-700",
          className
        )}
        {...props}
      >
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {children}
        </h2>
        {showCloseButton && onClose && (
          <Button
            variant="ghost"
            size="sm"
            colorScheme="neutral"
            isRound
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={20} />
          </Button>
        )}
      </div>
    );
  }
);

export const ModalBody = forwardRef<HTMLDivElement, ModalBodyProps>(
  ({ className, padding = "md", children, ...props }, ref) => {
    const paddingClasses = {
      xs: "px-4 py-2",
      sm: "px-5 py-3",
      md: "px-6 py-4",
      lg: "px-8 py-6",
      xl: "px-10 py-8",
      "2xl": "px-10 py-8",
    };

    return (
      <div
        ref={ref}
        className={cn("overflow-y-auto", paddingClasses[padding], className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

export const ModalFooter = forwardRef<HTMLDivElement, ModalFooterProps>(
  ({ className, justify = "end", children, ...props }, ref) => {
    const justifyClasses = {
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3",
          "px-6 py-4",
          "border-t border-gray-200 dark:border-gray-700",
          justifyClasses[justify],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

export const Modal = forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      isOpen,
      onClose,
      size = "md",
      placement = "center",
      closeOnOverlayClick = true,
      closeOnEsc = true,
      showCloseButton = true,
      preventScroll = true,
      initialFocusRef,
      finalFocusRef,
      children,
      className,
      ...restProps
    },
    ref
  ) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const previousActiveElement = useRef<HTMLElement | null>(null);

    // Use the enhanced scroll lock hook
    const { scrollRef } = useScrollLock<HTMLDivElement>(
      isOpen && preventScroll,
      {
        preventScrollChaining: true,
      }
    );

    // Handle ESC key
    useEffect(() => {
      if (!isOpen || !closeOnEsc) return;

      const handleEsc = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          onClose();
        }
      };

      document.addEventListener("keydown", handleEsc);
      return () => document.removeEventListener("keydown", handleEsc);
    }, [isOpen, closeOnEsc, onClose]);

    // Handle focus management
    useEffect(() => {
      if (!isOpen) return;

      previousActiveElement.current = document.activeElement as HTMLElement;

      if (initialFocusRef?.current) {
        initialFocusRef.current.focus();
      } else {
        // Focus the first focusable element in the modal
        const focusableElements = modalRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements?.length) {
          (focusableElements[0] as HTMLElement).focus();
        }
      }

      return () => {
        if (finalFocusRef?.current) {
          finalFocusRef.current.focus();
        } else if (previousActiveElement.current) {
          previousActiveElement.current.focus();
        }
      };
    }, [isOpen, initialFocusRef, finalFocusRef]);

    if (!isOpen) return null;

    const handleOverlayClick = (e: React.MouseEvent) => {
      if (closeOnOverlayClick && e.target === e.currentTarget) {
        onClose();
      }
    };

    const modalContent = (
      <div className="fixed inset-0 z-50">
        <ModalOverlay />
        <div
          className={cn("fixed inset-0 z-50 flex", placementClasses[placement])}
          onClick={handleOverlayClick}
        >
          <ModalContent
            ref={modalRef}
            size={size}
            className={cn("flex flex-col", className)}
            {...restProps}
          >
            <div ref={scrollRef} className="flex-1 overflow-y-auto min-h-0">
              {typeof children === "function"
                ? children({ onClose })
                : children}
            </div>
          </ModalContent>
        </div>
      </div>
    );

    return modalContent;
  }
);

Modal.displayName = "Modal";
ModalOverlay.displayName = "ModalOverlay";
ModalContent.displayName = "ModalContent";
ModalHeader.displayName = "ModalHeader";
ModalBody.displayName = "ModalBody";
ModalFooter.displayName = "ModalFooter";
