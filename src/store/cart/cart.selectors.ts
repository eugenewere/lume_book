import { RootState } from "../root.reducer";

const selectActiveOrder = (state: RootState) => state.cart.activeOrder;

const selectIsDrawerVisible = (state: RootState) => state.cart.isDrawerVisible;

const selectHasActiveOrder = (state: RootState) => !!state.cart.activeOrder;

const selectCartItemCount = (state: RootState) =>
  state.cart.activeOrder ? 1 : 0;

const selectActiveOrderId = (state: RootState) => state.cart.activeOrder?._id;

const selectActiveOrderSummary = (state: RootState) => {
  const order = state.cart.activeOrder;
  if (!order) return null;

  return {
    orderId: order._id,
    title: order.storyDetails.title,
    childName: order.profileInfo.name,
    priceTier: order.priceTierType,
  };
};

export const cartSelectors = {
  selectActiveOrder,
  selectIsDrawerVisible,
  selectHasActiveOrder,
  selectCartItemCount,
  selectActiveOrderId,
  selectActiveOrderSummary,
};
