import { useCallback } from "react";
import { uiActions } from "../store/ui/ui.actions";
import { Toast } from "../store/ui/ui.state";
import { useAppDispatch } from "../store";

type ToastType = Toast["type"];
type ToastOptions = {
  duration?: number;
};

const DEFAULT_DURATION = 1000 * 10;

export const useToast = () => {
  const dispatch = useAppDispatch();

  const showToast = useCallback(
    (type: ToastType, message: string, options?: ToastOptions) => {
      dispatch(
        uiActions.addToast({
          type,
          message,
          duration: options?.duration || DEFAULT_DURATION,
        })
      );
    },
    []
  );

  const success = useCallback(
    (message: string, options?: ToastOptions) => {
      showToast("success", message, options);
    },
    [showToast]
  );

  const error = useCallback(
    (message: string, options?: ToastOptions) => {
      showToast("error", message, options);
    },
    [showToast]
  );

  const warning = useCallback(
    (message: string, options?: ToastOptions) => {
      showToast("warning", message, options);
    },
    [showToast]
  );

  const info = useCallback(
    (message: string, options?: ToastOptions) => {
      showToast("info", message, options);
    },
    [showToast]
  );

  return {
    success,
    error,
    warning,
    info,
  };
};
