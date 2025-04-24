import { Order } from "../../models/order.model";
import { StoryPageTextEdit } from "../schemas/story-edit.schema";

export type UpdateOrderStoryPagesRequest = {
  orderId: string;
  storyPages: StoryPageTextEdit[];
};

export type UpdateOrderStoryPagesResponse = {} & Order;
