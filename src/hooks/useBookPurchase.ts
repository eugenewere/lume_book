import { useCallback } from "react";
import { useSelector } from "react-redux";
import { editorSelectors } from "../store/editor/editor.selectors";
import { PaymentService } from "../services/http/payment.service";
import { CreateCheckoutSessionRequest } from "../types/payment/CheckoutSession.type";
import { PaymentCurrencyEnum } from "../enums/paymentCurrency.enum";

export const useBookPurchase = () => {
  const order = useSelector(editorSelectors.order);
  const isGenerationComplete = useSelector(
    editorSelectors.isGenerationComplete
  );

  const handlePurchase = useCallback(async () => {
    if (!order?._id) return;

    const item: CreateCheckoutSessionRequest = {
      amount: 1,
      currency: PaymentCurrencyEnum.USD,
      orderId: order._id,
      bookTitle: order.storyDetails.title,
    };

    const response = await PaymentService.createCheckoutSession(item);

    if (!response.isSucceeded || !response.data) return;

    window.location.href = response.data.url;
  }, [order]);

  return {
    handlePurchase,
    isGenerationComplete,
    canPurchase: !!order?._id,
  };
};
