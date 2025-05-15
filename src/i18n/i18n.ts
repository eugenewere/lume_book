import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Import translations
import translationEN from "./locales/en/translation.json";
import translationES from "./locales/es/translation.json";
import translationFR from "./locales/fr/translation.json";
import privacyPolicyEN from "./locales/en/privacy-policy.json";
import privacyPolicyES from "./locales/es/privacy-policy.json";
import privacyPolicyFR from "./locales/fr/privacy-policy.json";
import termsOfServiceEN from "./locales/en/terms-of-service.json";
import shippingPolicyEN from "./locales/en/shipping-policy.json";
import contactUsEN from "./locales/en/contactUs.json";
import aboutEN from "./locales/en/about.json";
import faqEN from "./locales/en/faq.json";

// Define available languages
export const languages = {
  en: { nativeName: "English", flag: "🇺🇸" },
  es: { nativeName: "Español", flag: "🇪🇸" },
  fr: { nativeName: "Français", flag: "🇫🇷" },
};

// Initialize i18next
i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: translationEN,
      privacyPolicy: privacyPolicyEN,
      "shipping-policy": shippingPolicyEN,
      termsOfService: termsOfServiceEN,
      contactUs: contactUsEN,
      about: aboutEN,
      faq: faqEN,
    },
    es: {
      translation: translationES,
      privacyPolicy: privacyPolicyES,
    },
    fr: {
      translation: translationFR,
      privacyPolicy: privacyPolicyFR,
    },
  },
  lng: localStorage.getItem("i18nextLng") || "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false, // React already escapes variables
  },
  detection: {
    order: ["localStorage", "navigator"],
    caches: ["localStorage"],
  },
});

export default i18n;
