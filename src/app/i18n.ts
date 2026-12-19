import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import ruTranslation from "../locales/ru/translation.json";
import enTranslation from "../locales/en/translation.json";

const savedLang = localStorage.getItem("app_lang") || "ru";

i18n.use(initReactI18next).init({
  resources: {
    ru: { translation: ruTranslation },
    en: { translation: enTranslation },
  },
  lng: savedLang,
  fallbackLng: "ru",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
