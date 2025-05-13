import { useState, useEffect } from "react";

/**
 * Hook that returns whether a component has mounted.
 * Used to ensure proper initial animations.
 */
export const useIsMounted = (): boolean => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    return () => {
      setIsMounted(false);
    };
  }, []);

  return isMounted;
};
