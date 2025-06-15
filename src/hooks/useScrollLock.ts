import { useEffect, useRef, useCallback } from "react";

export interface UseScrollLockOptions {
  preventScrollChaining?: boolean;
}

// Global state to handle nested scroll locks
let scrollLockCount = 0;
let globalOriginalStyles: {
  overflow: string;
  paddingRight: string;
} | null = null;

export const useScrollLock = <T extends HTMLElement = HTMLDivElement>(
  isLocked: boolean,
  options: UseScrollLockOptions = {}
): {
  scrollRef: React.RefObject<T | null>;
} => {
  const { preventScrollChaining = false } = options;
  const scrollRef = useRef<T | null>(null);

  // Track if this instance contributed to the lock count
  const isContributingToLock = useRef(false);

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

  // Handle body scroll lock with global counter
  useEffect(() => {
    if (isLocked && !isContributingToLock.current) {
      // This instance is now contributing to the lock
      isContributingToLock.current = true;
      scrollLockCount++;

      // Only save original styles when transitioning from 0 to 1 locks
      if (scrollLockCount === 1) {
        globalOriginalStyles = {
          overflow: document.body.style.overflow,
          paddingRight: document.body.style.paddingRight,
        };

        const scrollbarWidth =
          window.innerWidth - document.documentElement.clientWidth;

        document.body.style.overflow = "hidden";

        if (scrollbarWidth > 0) {
          document.body.style.paddingRight = `${scrollbarWidth}px`;
        }
      }
    } else if (!isLocked && isContributingToLock.current) {
      // This instance is no longer contributing to the lock
      isContributingToLock.current = false;
      scrollLockCount--;

      // Only restore original styles when transitioning from 1 to 0 locks
      if (scrollLockCount === 0 && globalOriginalStyles) {
        document.body.style.overflow = globalOriginalStyles.overflow;
        document.body.style.paddingRight = globalOriginalStyles.paddingRight;
        globalOriginalStyles = null;
      }
    }

    return () => {
      // Cleanup: If this instance was contributing to the lock, remove its contribution
      if (isContributingToLock.current) {
        isContributingToLock.current = false;
        scrollLockCount--;

        // Restore original styles if this was the last lock
        if (scrollLockCount === 0 && globalOriginalStyles) {
          document.body.style.overflow = globalOriginalStyles.overflow;
          document.body.style.paddingRight = globalOriginalStyles.paddingRight;
          globalOriginalStyles = null;
        }
      }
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
