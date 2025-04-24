import { Order } from "../../models/order.model";
import { StoryPageTextEdit } from "../schemas/story-edit.schema";

export type CompleteOrderRequest = {
  sessionId: string;
  storyPages: StoryPageTextEdit[];
};

export type CompleteOrderResponse = {} & Order;
