export type LoginRequest = {
  email: string;
  phone: string;
  messageConsentPreferences: {
    promotionalConsent: boolean;
    orderUpdatesConsent: boolean;
  };
};

export type LoginResponse = {
  message: string;
  userId: string;
};
