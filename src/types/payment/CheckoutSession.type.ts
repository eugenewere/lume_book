export type CheckoutSessionResponse = {
  sessionId: string;
  url: string;
};

export type CreateCheckoutSessionRequest = {
  orderId: string;
  bookTitle: string;
};
