import { RootState } from "../root.reducer.ts";

export const selectOrders = (state: RootState) => state.orders.orders;
