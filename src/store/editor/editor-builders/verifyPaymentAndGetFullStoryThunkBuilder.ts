import { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { PaymentService } from "../../../services/http/payment.service";
import { VerifyPaymentRequest } from "../../../types/payment/VerifyPayment.type";
import { EditorState } from "../editor.types";
import { isFullStoryGenerationComplete } from "../../../utils/story.utils";

export const verifyPaymentAndGetFullStoryThunk = createAsyncThunk(
  "editor/verifyPaymentAndGetFullStoryThunk",
  async (request: VerifyPaymentRequest, thunkApi) => {
    const response = await PaymentService.verifyPayment(request);
    return response;
  }
);

export const verifyPaymentAndGetFullStoryThunkBuilder = (
  builder: ActionReducerMapBuilder<EditorState>
) => {
  builder.addCase(verifyPaymentAndGetFullStoryThunk.pending, (state) => {});
  builder.addCase(
    verifyPaymentAndGetFullStoryThunk.fulfilled,
    (state, action) => {
      if (!action.payload.data) return;
      state.order = action.payload.data;

      const isComplete = isFullStoryGenerationComplete(action.payload.data);
      state.isGenerating = !isComplete;
      state.isGenerationComplete = isComplete;
    }
  );
  builder.addCase(
    verifyPaymentAndGetFullStoryThunk.rejected,
    (state, action) => {
      state.error = action.error.message || null;
    }
  );
};
