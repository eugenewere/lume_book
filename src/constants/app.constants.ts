export const APP_NAME = "Whimsy-AI";
export const APP_DESCRIPTION =
  "A modern React application with TypeScript and Tailwind CSS";
export const APP_URL = "https://example.com";
export const APP_DEFAULT_IMAGE = "/images/og-image.jpg";
export const APP_TWITTER_HANDLE = "@yourhandle";
export const APP_TOAST_DURATION = 1000 * 10;
export const SESSION_ID_KEY = "session_id";
export const DEFAULT_SUPPORT_EMAIL = "support@whimsy-ai.com";

export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  CONTACT: "/contact",
  SHIPPING_POLICY: "/shipping-policy",
  PRIVACY_POLICY: "/privacy-policy",
  LOGIN: "/login",
  EDITOR: "/editor",
  EDITOR_PREVIEW: "/editor/preview",
  EDITOR_EDIT: "/editor",
  ORDER_COMPLETE: "/order-complete",
  TERMS_OF_SERVICE: "/terms-of-service",
  FAQ: "/faq",
  SANDBOX: "/sandbox", // Development only
  BOOKS: "/books",
  MY_ORDERS: "/orders",
};

export const NAV_LINKS = [
  // { label: "About", href: ROUTES.ABOUT }, // Commented out for now
  { label: "Contact", href: ROUTES.CONTACT, authRequired: false },
  { label: "Privacy Policy", href: ROUTES.PRIVACY_POLICY, authRequired: false },
  { label: "Terms of Service", href: ROUTES.TERMS_OF_SERVICE, authRequired: false },
  { label: "Shipping Policy", href: ROUTES.SHIPPING_POLICY, authRequired: false },
  { label: "FAQ", href: ROUTES.FAQ, authRequired: false },
  { label: "My Orders", href: ROUTES.MY_ORDERS, authRequired: false },
];

// Development-only navigation links
export const DEV_NAV_LINKS = [
  ...(import.meta.env.DEV ? [{ label: "Sandbox", href: ROUTES.SANDBOX }] : []),
];
