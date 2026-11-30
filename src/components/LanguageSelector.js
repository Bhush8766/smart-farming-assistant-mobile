
import React, { useState } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator
} from "react-native";

import { useTranslation } from "react-i18next";
import { changeLanguage } from "../localization/i18n";

const languages = [
  {
    code: "en",
    label: "English",
    nativeLabel: "English"
  },
  {
    code: "mr",
    label: "Marathi",
    nativeLabel: "मराठी"
  },
  {
    code: "hi",
    label: "Hindi",
    nativeLabel: "हिंदी"
  }
];

export default function LanguageSelector() {
  const { i18n, t } = useTranslation();

  const [loading, setLoading] = useState(false);

  const selectedLanguage = i18n.resolvedLanguage || i18n.language;

  const handleLanguageChange = async (languageCode) => {
    if (selectedLanguage === languageCode || loading) {
      return;
    }

    try {
      setLoading(true);
      await changeLanguage(languageCode);
    } catch (error) {
      console.log("Language selection error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        {t("selectLanguage")}
      </Text>

      <Text style={styles.description}>
        Choose your preferred app language
      </Text>

      {languages.map((language) => {
        const isSelected = selectedLanguage === language.code;

        return (
          <TouchableOpacity
            key={language.code}
            style={[
              styles.languageButton,
              isSelected && styles.selectedButton
            ]}
            onPress={() => handleLanguageChange(language.code)}
            disabled={loading}
            activeOpacity={0.7}
          >
            <View style={styles.languageInfo}>
              <Text style={styles.languageName}>
                {language.label}
              </Text>

              <Text style={styles.nativeName}>
                {language.nativeLabel}
              </Text>
            </View>

            {isSelected && (
              <Text style={styles.checkMark}>✓</Text>
            )}
          </TouchableOpacity>
        );
      })}

      {loading && (
        <ActivityIndicator
          size="small"
          color="#2E7D32"
          style={styles.loader}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 14,
    marginVertical: 10
  },

  heading: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1B5E20",
    marginBottom: 5
  },

  description: {
    fontSize: 13,
    color: "#777777",
    marginBottom: 15
  },

  languageButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "#FFFFFF"
  },

  selectedButton: {
    borderColor: "#2E7D32",
    backgroundColor: "#EAF5EA"
  },

  languageInfo: {
    flexDirection: "column"
  },

  languageName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333333"
  },

  nativeName: {
    fontSize: 13,
    color: "#777777",
    marginTop: 3
  },

  checkMark: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2E7D32"
  },

  loader: {
    marginTop: 8
  }
});
