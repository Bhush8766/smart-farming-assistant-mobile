
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";

import en from "./translations/en.json";
import mr from "./translations/mr.json";
import hi from "./translations/hi.json";

const LANGUAGE_KEY = "appLanguage";

const resources = {
  en: {
    translation: en
  },
  mr: {
    translation: mr
  },
  hi: {
    translation: hi
  }
};

const initializeI18n = async () => {
  try {
    const savedLanguage = await AsyncStorage.getItem(LANGUAGE_KEY);

    await i18n.use(initReactI18next).init({
      resources,
      lng: savedLanguage || "en",
      fallbackLng: "en",
      compatibilityJSON: "v4",
      interpolation: {
        escapeValue: false
      }
    });

    console.log("Language initialized:", savedLanguage || "en");
  } catch (error) {
    console.log("Language initialization error:", error);
  }
};

export const changeLanguage = async (language) => {
  try {
    await i18n.changeLanguage(language);
    await AsyncStorage.setItem(LANGUAGE_KEY, language);

    console.log("Language changed to:", language);
  } catch (error) {
    console.log("Language change error:", error);
  }
};

export const getSavedLanguage = async () => {
  try {
    return (await AsyncStorage.getItem(LANGUAGE_KEY)) || "en";
  } catch (error) {
    return "en";
  }
};

export default initializeI18n;
