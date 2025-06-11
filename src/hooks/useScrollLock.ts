import { useEffect, useRef, useCallback } from "react";

export interface UseScrollLockOptions {
  preventScrollChaining?: boolean;
}

export const useScrollLock = <T extends HTMLElement = HTMLDivElement>(
  isLocked: boolean,
  options: UseScrollLockOptions = {}
): {
  scrollRef: React.RefObject<T | null>;
} => {
  const { preventScrollChaining = false } = options;
  const scrollRef = useRef<T | null>(null);

  // Prevent scroll chaining on modal content
  const handleWheel = useCallback(
    (e: WheelEvent) => {
      if (!preventScrollChaining || !scrollRef.current) return;

      const element = scrollRef.current;
      const { scrollTop, scrollHeight, clientHeight } = element;
      const isScrollingUp = e.deltaY < 0;
      const isScrollingDown = e.deltaY > 0;

      // Check if content is actually scrollable
      const isScrollable = scrollHeight > clientHeight;
      if (!isScrollable) return;

      // Only prevent scroll chaining when at the exact edges AND trying to scroll beyond
      const isAtTop = scrollTop <= 1; // Small tolerance for floating point precision
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 1;

      // Only prevent if we're trying to scroll beyond the boundaries
      if ((isScrollingUp && isAtTop) || (isScrollingDown && isAtBottom)) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    [preventScrollChaining]
  );

  // Handle body scroll lock
  useEffect(() => {
    if (isLocked) {
      const scrollbarWidth =
        window.innerWidth - document.documentElement.clientWidth;

      document.body.style.overflow = "hidden";

      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
    } else {
      // Explicitly restore when not locked
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    }

    return () => {
      // Always restore on cleanup
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [isLocked]);

  // Handle scroll chaining prevention
  useEffect(() => {
    if (!preventScrollChaining || !isLocked || !scrollRef.current) return;

    const element = scrollRef.current;
    element.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      element.removeEventListener("wheel", handleWheel);
    };
  }, [isLocked, preventScrollChaining, handleWheel]);

  return { scrollRef };
};
