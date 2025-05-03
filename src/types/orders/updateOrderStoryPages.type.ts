import { GeneratedPage } from "../../models/order.model";
import { Order } from "../../models/order.model";

export type UpdateOrderStoryPagesRequest = {
  orderId: string;
  storyPages: Omit<GeneratedPage, "imagePrompt">[];
};

export type UpdateOrderStoryPagesResponse = {} & Order;
