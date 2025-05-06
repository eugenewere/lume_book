import { globalSelectors } from "../../../store/global/global.selectors";
import { useSelector } from "react-redux";
import { useScrollLock } from "../../../hooks/useScrollLock";

export const GlobalLoader = () => {
  const isLoading = useSelector(globalSelectors.isLoading);
  useScrollLock(isLoading);

  if (!isLoading) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
      aria-label="Loading"
      role="alert"
    >
      <div className="p-4 rounded-lg shadow-lg">
        <div className="animate-spin rounded-full h-14 w-14 border-4 border-primary-600 border-t-transparent"></div>
      </div>
    </div>
  );
};
