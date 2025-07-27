import { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import {
  verifyPaymentAndGetFullStoryThunk,
  verifyPaymentAndGetFullStoryThunkBuilder,
} from "./verifyPaymentAndGetFullStoryThunkBuilder";
import { EditorState } from "../editor.types";
import {
  updateOrderStoryPagesThunkBuilder,
  updateOrderStoryPagesThunk,
} from "./updateOrderStoryPagesThunkBuilder";
import {
  createPreOrderThunkBuilder,
  createPreOrderThunk,
} from "./createPreOrderThunkBuilder";
import {
  getOrderByIdThunkBuilder,
  getOrderByIdThunk,
} from "./getOrderByIdThunkBuilder";
import {
  updateOrderPricingTierThunkBuilder,
  updateOrderPricingTierThunk,
} from "./updateOrderPricingTierThunkBuilder";
export const editorThunkActionsBuilder = (
  builder: ActionReducerMapBuilder<EditorState>
) => {
  createPreOrderThunkBuilder(builder);
  verifyPaymentAndGetFullStoryThunkBuilder(builder);
  updateOrderStoryPagesThunkBuilder(builder);
  updateOrderPricingTierThunkBuilder(builder);
  getOrderByIdThunkBuilder(builder);
};

export const editorThunkActions = {
  verifyPaymentAndGetFullStoryThunk,
  updateOrderStoryPagesThunk,
  updateOrderPricingTierThunk,
  createPreOrderThunk,
  getOrderByIdThunk,
};
