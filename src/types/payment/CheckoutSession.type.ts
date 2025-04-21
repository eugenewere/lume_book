export type CheckoutSessionResponse = {
  sessionId: string;
  url: string;
};

export type CreateCheckoutSessionRequest = {
  amount: number;
  currency: string;
  orderId: string;
  bookTitle: string;
};
