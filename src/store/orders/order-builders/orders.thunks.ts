import {orderApiService} from "../../../services/http/order.service.ts";
import {createAsyncThunk} from "@reduxjs/toolkit";


export const fetchOrdersData = createAsyncThunk('orders/fetchOrdersData', async () => {
  return await orderApiService.getUserOrders()
})