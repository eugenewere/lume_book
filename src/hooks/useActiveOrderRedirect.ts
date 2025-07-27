import { useSelector } from "react-redux";
import { useAppDispatch } from "../store";
import { cartSelectors } from "../store/cart/cart.selectors";
import { cartActions } from "../store/cart/cart.slice";
import { uiActions } from "../store/ui/ui.actions";

export const useActiveOrderRedirect = () => {
  const hasActiveOrder = useSelector(cartSelectors.selectHasActiveOrder);
  const dispatch = useAppDispatch();

  const redirectIfHasOrder = (fallbackAction?: () => void) => {
    if (hasActiveOrder) {
      // Show cart drawer with existing order
      dispatch(cartActions.toggleCartDrawer());

      // Optional: Show helpful toast
      dispatch(
        uiActions.addToast({
          type: "info",
          message: "Continue your existing book or clear it to start fresh!",
          duration: 4000,
        })
      );

      return true; // Blocked
    }

    // No active order, proceed with action
    fallbackAction?.();
    return false; // Not blocked
  };

  return {
    hasActiveOrder,
    redirectIfHasOrder,
  };
};
