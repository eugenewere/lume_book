import { fetchOrdersStart, fetchOrdersSuccess, fetchOrdersFailure } from "../orders.reducer.ts";
import { orderApiService } from "../../../services/http/order.service.ts";

export const fetchOrders = () => async (dispatch) => {
  try {
    dispatch(fetchOrdersStart());
    const response = await orderApiService.getUserOrders();
    if (response.data) {
      dispatch(fetchOrdersSuccess(response.data?.orders));
    } else {
      dispatch(fetchOrdersFailure("Failed to fetch orders"));
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
    dispatch(fetchOrdersFailure(errorMessage));
  }
};
