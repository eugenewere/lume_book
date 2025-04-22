import { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { PaymentService } from "../../../services/http/payment.service";
import { VerifyPaymentRequest } from "../../../types/payment/VerifyPayment.type";
import { EditorState } from "../editor.types";
import { StripePaymentStatus } from "../../../enums/stripePaymentStatus.enum";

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
  builder.addCase(verifyPaymentAndGetFullStoryThunk.pending, (state) => {
    state.isLoading = true;
  });
  builder.addCase(
    verifyPaymentAndGetFullStoryThunk.fulfilled,
    (state, action) => {
      state.isLoading = false;
      if (!action.payload.data) return;
      state.order = action.payload.data;
    }
  );
  builder.addCase(
    verifyPaymentAndGetFullStoryThunk.rejected,
    (state, action) => {
      state.isLoading = false;
      state.error = action.error.message || null;
    }
  );
};
