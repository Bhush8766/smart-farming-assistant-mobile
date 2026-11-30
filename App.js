
import React, { useEffect, useState } from "react";

import {
  View,
  ActivityIndicator,
  StyleSheet
} from "react-native";

import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AuthProvider } from "./src/context/AuthContext";
import AppNavigator from "./src/navigation/AppNavigator";

import initializeI18n from "./src/localization/i18n";

export default function App() {
  const [languageReady, setLanguageReady] = useState(false);

  useEffect(() => {
    const setupLanguage = async () => {
      await initializeI18n();
      setLanguageReady(true);
    };

    setupLanguage();
  }, []);

  if (!languageReady) {
    return (
      <SafeAreaProvider>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2E7D32" />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <StatusBar style="dark" backgroundColor="#F5F8F5" />
        <AppNavigator />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F8F5"
  }
});
