export type ContactUsEmailRequest = {
  fullName: string;
  email: string;
  phoneNumber: string;
  inquiryType: string;
  message: string;
};

export type SendContactUsEmailResponse = {
  message: string;
};
