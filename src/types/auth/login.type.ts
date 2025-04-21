export type LoginRequest = {
  email: string;
  phone: string;
};

export type LoginResponse = {
  message: string;
  userId: string;
};
