import { ChildProfile } from "../../types/child/child.types";
import { Order } from "../../models/order.model";

export type GeneratePartialStoryWithAvatarRequest = {
  storyId: number;
  orderId: string;
};

export type GeneratePartialStoryWithAvatarResponse = {
  order: Order;
};
