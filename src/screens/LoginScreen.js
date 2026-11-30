
import React, { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

import COLORS from "../constants/colors";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import { useAuth } from "../context/AuthContext";

const loginTranslations = {
  en: {
    appName: "Smart Farming",
    subtitle: "Your smart farming companion",
    heading: "Welcome Back!",
    description: "Login to manage your farm and get smart agricultural advice.",
    emailLabel: "Email Address",
    emailPlaceholder: "Enter your email",
    passwordLabel: "Password",
    passwordPlaceholder: "Enter your password",
    login: "Login",
    registerQuestion: "Don't have an account?",
    register: "Register",
    footer: "Grow Better. Farm Smarter. 🌱",
    missingTitle: "Missing Information",
    missingMessage: "Please enter your email and password.",
    failedTitle: "Login Failed",
    failedMessage: "Unable to login. Please try again."
  },

  mr: {
    appName: "स्मार्ट फार्मिंग",
    subtitle: "तुमचा स्मार्ट शेती साथीदार",
    heading: "पुन्हा स्वागत आहे!",
    description: "तुमची शेती व्यवस्थापित करण्यासाठी आणि स्मार्ट कृषी सल्ला मिळवण्यासाठी लॉगिन करा.",
    emailLabel: "ईमेल पत्ता",
    emailPlaceholder: "तुमचा ईमेल टाका",
    passwordLabel: "पासवर्ड",
    passwordPlaceholder: "तुमचा पासवर्ड टाका",
    login: "लॉगिन",
    registerQuestion: "तुमचे खाते नाही का?",
    register: "नोंदणी करा",
    footer: "चांगली वाढ. स्मार्ट शेती. 🌱",
    missingTitle: "माहिती अपूर्ण आहे",
    missingMessage: "कृपया तुमचा ईमेल आणि पासवर्ड टाका.",
    failedTitle: "लॉगिन अयशस्वी",
    failedMessage: "लॉगिन करता आले नाही. कृपया पुन्हा प्रयत्न करा."
  },

  hi: {
    appName: "स्मार्ट फार्मिंग",
    subtitle: "आपका स्मार्ट खेती साथी",
    heading: "वापसी पर स्वागत है!",
    description: "अपने खेत का प्रबंधन करने और स्मार्ट कृषि सलाह पाने के लिए लॉगिन करें।",
    emailLabel: "ईमेल पता",
    emailPlaceholder: "अपना ईमेल दर्ज करें",
    passwordLabel: "पासवर्ड",
    passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
    login: "लॉगिन",
    registerQuestion: "क्या आपका खाता नहीं है?",
    register: "रजिस्टर करें",
    footer: "बेहतर विकास। स्मार्ट खेती। 🌱",
    missingTitle: "जानकारी अधूरी है",
    missingMessage: "कृपया अपना ईमेल और पासवर्ड दर्ज करें।",
    failedTitle: "लॉगिन असफल",
    failedMessage: "लॉगिन नहीं हो सका। कृपया पुनः प्रयास करें।"
  }
};

export default function LoginScreen({ navigation }) {
  const { signIn } = useAuth();
  const { i18n } = useTranslation();

  const language = i18n.language?.split("-")[0] || "en";
  const tr = loginTranslations[language] || loginTranslations.en;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert(
        tr.missingTitle,
        tr.missingMessage
      );
      return;
    }

    try {
      setLoading(true);

      await signIn({
        email: email.trim().toLowerCase(),
        password
      });

      // AppNavigator will show authenticated screens automatically.
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        tr.failedMessage;

      Alert.alert(tr.failedTitle, message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Logo */}
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Ionicons
              name="leaf"
              size={45}
              color={COLORS.white}
            />
          </View>

          <Text style={styles.appName}>
            {tr.appName}
          </Text>

          <Text style={styles.appSubtitle}>
            {tr.subtitle}
          </Text>
        </View>

        {/* Login Form */}
        <View style={styles.formContainer}>
          <Text style={styles.heading}>
            {tr.heading}
          </Text>

          <Text style={styles.description}>
            {tr.description}
          </Text>

          <CustomInput
            label={tr.emailLabel}
            value={email}
            onChangeText={setEmail}
            placeholder={tr.emailPlaceholder}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <View>
            <CustomInput
              label={tr.passwordLabel}
              value={password}
              onChangeText={setPassword}
              placeholder={tr.passwordPlaceholder}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />

            <TouchableOpacity
              style={styles.passwordToggle}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={
                  showPassword
                    ? "eye-off-outline"
                    : "eye-outline"
                }
                size={21}
                color={COLORS.secondaryText}
              />
            </TouchableOpacity>
          </View>

          <CustomButton
            title={tr.login}
            onPress={handleLogin}
            loading={loading}
          />

          {/* Register Navigation */}
          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>
              {tr.registerQuestion}
            </Text>

            <TouchableOpacity
              onPress={() => navigation.navigate("Register")}
            >
              <Text style={styles.registerLink}>
                {" "}{tr.register}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>
          {tr.footer}
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 35
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 35
  },

  logoCircle: {
    width: 85,
    height: 85,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15
  },

  appName: {
    fontSize: 27,
    fontWeight: "800",
    color: COLORS.primaryDark
  },

  appSubtitle: {
    fontSize: 13,
    color: COLORS.secondaryText,
    marginTop: 5
  },

  formContainer: {
    backgroundColor: COLORS.white,
    padding: 22,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  heading: {
    fontSize: 25,
    fontWeight: "800",
    color: COLORS.text
  },

  description: {
    fontSize: 13,
    color: COLORS.secondaryText,
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 25
  },

  passwordToggle: {
    position: "absolute",
    right: 15,
    top: 38,
    padding: 5
  },

  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
    flexWrap: "wrap"
  },

  registerText: {
    fontSize: 13,
    color: COLORS.secondaryText
  },

  registerLink: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.primary
  },

  footer: {
    textAlign: "center",
    color: COLORS.secondaryText,
    fontSize: 12,
    marginTop: 28
  }
});
