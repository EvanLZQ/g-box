import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import frCA from "./locales/fr-CA.json";

const stored = localStorage.getItem("gb_lang");
const browser = navigator.language || "en";
const initial =
  stored ||
  (browser.toLowerCase().startsWith("fr") ? "fr-CA" : "en");

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    "fr-CA": { translation: frCA },
  },
  lng: initial,
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

i18n.on("languageChanged", (lng) => {
  localStorage.setItem("gb_lang", lng);
  document.documentElement.lang = lng;
});

document.documentElement.lang = i18n.language;

export default i18n;
