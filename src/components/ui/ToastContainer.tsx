import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { selectToasts } from "../../store/ui/ui.selectors";
import { uiActions } from "../../store/ui/ui.actions";
import { CheckCircle, AlertCircle, Info, AlertTriangle, X } from "lucide-react";
import { cn } from "../../utils/cn";
import { useAppDispatch } from "../../store";

export const ToastContainer: React.FC = () => {
  const toasts = useSelector(selectToasts);
  const dispatch = useAppDispatch();

  // Auto-dismiss toasts based on their duration
  useEffect(() => {
    toasts.forEach((toast) => {
      if (toast.duration) {
        const timer = setTimeout(() => {
          dispatch(uiActions.removeToast(toast.id));
        }, toast.duration);

        return () => clearTimeout(timer);
      }
    });
  }, [toasts]);

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="assertive"
      className="fixed inset-x-0 bottom-0 md:top-4 md:bottom-auto md:right-4 md:left-auto z-[100] flex flex-col items-end gap-2 px-4 py-6 md:p-0 pointer-events-none"
    >
      <div className="flex flex-col w-full md:w-96 items-center md:items-end gap-3">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cn(
              "w-full pointer-events-auto max-w-full md:max-w-sm overflow-hidden rounded-lg shadow-xl backdrop-blur-[2px] dark:backdrop-blur-[4px] ring-1 ring-black ring-opacity-5 transition-all duration-300 ease-in-out transform translate-y-0 opacity-100",
              "animate-fadeIn",
              {
                "bg-green-50 ring-green-300 dark:bg-green-900/70 dark:ring-green-700":
                  toast.type === "success",
                "bg-red-50 ring-red-300 dark:bg-red-900/70 dark:ring-red-700":
                  toast.type === "error",
                "bg-amber-50 ring-amber-300 dark:bg-amber-900/70 dark:ring-amber-700":
                  toast.type === "warning",
                "bg-blue-50 ring-blue-300 dark:bg-blue-900/70 dark:ring-blue-700":
                  toast.type === "info",
              }
            )}
          >
            <div className="flex p-4 items-center">
              <div className="flex-shrink-0 flex items-center justify-center">
                {toast.type === "success" && (
                  <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-300" />
                )}
                {toast.type === "error" && (
                  <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-300" />
                )}
                {toast.type === "warning" && (
                  <AlertTriangle className="h-6 w-6 text-amber-600 dark:text-amber-300" />
                )}
                {toast.type === "info" && (
                  <Info className="h-6 w-6 text-blue-600 dark:text-blue-300" />
                )}
              </div>

              <div className="ml-3 w-0 flex-1 flex items-center">
                <p
                  className={cn("text-sm font-medium leading-5", {
                    "text-green-800 dark:text-green-100":
                      toast.type === "success",
                    "text-red-800 dark:text-red-100": toast.type === "error",
                    "text-amber-800 dark:text-amber-100":
                      toast.type === "warning",
                    "text-blue-800 dark:text-blue-100": toast.type === "info",
                  })}
                >
                  {toast.message}
                </p>
              </div>

              <div className="ml-4 flex-shrink-0 flex items-center">
                <button
                  type="button"
                  className={cn(
                    "inline-flex items-center justify-center h-6 w-6 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors",
                    {
                      "text-green-500 hover:text-green-700 dark:text-green-300 dark:hover:text-green-200 focus:ring-green-500":
                        toast.type === "success",
                      "text-red-500 hover:text-red-700 dark:text-red-300 dark:hover:text-red-200 focus:ring-red-500":
                        toast.type === "error",
                      "text-amber-500 hover:text-amber-700 dark:text-amber-300 dark:hover:text-amber-200 focus:ring-amber-500":
                        toast.type === "warning",
                      "text-blue-500 hover:text-blue-700 dark:text-blue-300 dark:hover:text-blue-200 focus:ring-blue-500":
                        toast.type === "info",
                    }
                  )}
                  onClick={() => dispatch(uiActions.removeToast(toast.id))}
                >
                  <span className="sr-only">Close</span>
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
