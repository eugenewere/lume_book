import React from "react";
import { useSelector } from "react-redux";
import { ShoppingCart } from "lucide-react";
import { useAppDispatch } from "../../../store";
import { cartSelectors } from "../../../store/cart/cart.selectors";
import { cartActions } from "../../../store/cart/cart.slice";
import { Button, Badge } from "../../ui";

export const CartButton: React.FC = () => {
  const hasActiveOrder = useSelector(cartSelectors.selectHasActiveOrder);
  const cartItemCount = useSelector(cartSelectors.selectCartItemCount);
  const dispatch = useAppDispatch();

  const handleToggleCart = () => {
    dispatch(cartActions.toggleCartDrawer());
  };

  if (!hasActiveOrder) return null;

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleToggleCart}
      className="relative"
      aria-label="Toggle cart"
    >
      <ShoppingCart className="w-5 h-5" />
      <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
        {cartItemCount}
      </Badge>
    </Button>
  );
};
