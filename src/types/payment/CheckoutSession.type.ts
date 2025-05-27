export type CheckoutSessionResponse = {
  sessionId: string;
  url: string;
};

export type CreateCheckoutSessionRequest = {
  amount: number;
  orderId: string;
  bookTitle: string;
};
