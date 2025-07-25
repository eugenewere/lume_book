import { ApiResponse } from "../api-base";

export interface Order {
  id: string;
  title: string;
  description: string;
  images: string[];
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: string;
  updatedAt: string;
}

export interface GetUserOrdersResponseData {
  orders: Order[];
}

export type GetUserOrdersResponse = ApiResponse<GetUserOrdersResponseData>;
