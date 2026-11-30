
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

const registerTranslations = {
  en: {
    heading: "Create Account",
    subtitle: "Join Smart Farming Assistant and grow smarter.",
    fullName: "Full Name",
    namePlaceholder: "Enter your full name",
    email: "Email Address",
    emailPlaceholder: "Enter your email",
    mobile: "Mobile Number",
    mobilePlaceholder: "Enter 10-digit mobile number",
    password: "Password",
    passwordPlaceholder: "Create a password",
    confirmPassword: "Confirm Password",
    confirmPlaceholder: "Re-enter your password",
    createAccount: "Create Account",
    loginQuestion: "Already have an account?",
    login: "Login",
    footer: "Smart Farming Assistant 🌱",
    missingTitle: "Missing Information",
    missingMessage: "Please fill in all fields.",
    invalidEmailTitle: "Invalid Email",
    invalidEmailMessage: "Please enter a valid email address.",
    invalidMobileTitle: "Invalid Mobile Number",
    invalidMobileMessage: "Enter a valid 10-digit mobile number.",
    weakPasswordTitle: "Weak Password",
    weakPasswordMessage: "Password must contain at least 6 characters.",
    mismatchTitle: "Password Mismatch",
    mismatchMessage: "Both passwords must match.",
    successTitle: "Registration Successful",
    successMessage: "Your farmer account has been created.",
    continue: "Continue",
    failedTitle: "Registration Failed",
    failedMessage: "Unable to create your account."
  },

  mr: {
    heading: "खाते तयार करा",
    subtitle: "स्मार्ट फार्मिंग असिस्टंटमध्ये सामील व्हा आणि स्मार्ट शेती करा.",
    fullName: "पूर्ण नाव",
    namePlaceholder: "तुमचे पूर्ण नाव टाका",
    email: "ईमेल पत्ता",
    emailPlaceholder: "तुमचा ईमेल टाका",
    mobile: "मोबाईल क्रमांक",
    mobilePlaceholder: "१० अंकी मोबाईल क्रमांक टाका",
    password: "पासवर्ड",
    passwordPlaceholder: "पासवर्ड तयार करा",
    confirmPassword: "पासवर्डची पुष्टी करा",
    confirmPlaceholder: "पासवर्ड पुन्हा टाका",
    createAccount: "खाते तयार करा",
    loginQuestion: "आधीपासून खाते आहे का?",
    login: "लॉगिन",
    footer: "स्मार्ट फार्मिंग असिस्टंट 🌱",
    missingTitle: "माहिती अपूर्ण आहे",
    missingMessage: "कृपया सर्व माहिती भरा.",
    invalidEmailTitle: "अवैध ईमेल",
    invalidEmailMessage: "कृपया योग्य ईमेल पत्ता टाका.",
    invalidMobileTitle: "अवैध मोबाईल क्रमांक",
    invalidMobileMessage: "योग्य १० अंकी मोबाईल क्रमांक टाका.",
    weakPasswordTitle: "कमकुवत पासवर्ड",
    weakPasswordMessage: "पासवर्डमध्ये किमान ६ अक्षरे असणे आवश्यक आहे.",
    mismatchTitle: "पासवर्ड जुळत नाही",
    mismatchMessage: "दोन्ही पासवर्ड सारखे असणे आवश्यक आहे.",
    successTitle: "नोंदणी यशस्वी",
    successMessage: "तुमचे शेतकरी खाते तयार झाले आहे.",
    continue: "पुढे जा",
    failedTitle: "नोंदणी अयशस्वी",
    failedMessage: "तुमचे खाते तयार करता आले नाही."
  },

  hi: {
    heading: "खाता बनाएं",
    subtitle: "स्मार्ट फार्मिंग असिस्टेंट से जुड़ें और बेहतर खेती करें।",
    fullName: "पूरा नाम",
    namePlaceholder: "अपना पूरा नाम दर्ज करें",
    email: "ईमेल पता",
    emailPlaceholder: "अपना ईमेल दर्ज करें",
    mobile: "मोबाइल नंबर",
    mobilePlaceholder: "10 अंकों का मोबाइल नंबर दर्ज करें",
    password: "पासवर्ड",
    passwordPlaceholder: "पासवर्ड बनाएं",
    confirmPassword: "पासवर्ड की पुष्टि करें",
    confirmPlaceholder: "पासवर्ड दोबारा दर्ज करें",
    createAccount: "खाता बनाएं",
    loginQuestion: "क्या आपका पहले से खाता है?",
    login: "लॉगिन",
    footer: "स्मार्ट फार्मिंग असिस्टेंट 🌱",
    missingTitle: "जानकारी अधूरी है",
    missingMessage: "कृपया सभी जानकारी भरें।",
    invalidEmailTitle: "अमान्य ईमेल",
    invalidEmailMessage: "कृपया सही ईमेल पता दर्ज करें।",
    invalidMobileTitle: "अमान्य मोबाइल नंबर",
    invalidMobileMessage: "सही 10 अंकों का मोबाइल नंबर दर्ज करें।",
    weakPasswordTitle: "कमजोर पासवर्ड",
    weakPasswordMessage: "पासवर्ड में कम से कम 6 अक्षर होने चाहिए।",
    mismatchTitle: "पासवर्ड मेल नहीं खाता",
    mismatchMessage: "दोनों पासवर्ड एक जैसे होने चाहिए।",
    successTitle: "पंजीकरण सफल",
    successMessage: "आपका किसान खाता बन गया है।",
    continue: "जारी रखें",
    failedTitle: "पंजीकरण असफल",
    failedMessage: "आपका खाता नहीं बन सका।"
  }
};

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const { i18n } = useTranslation();

  const language = i18n.language?.split("-")[0] || "en";
  const tr = registerTranslations[language] || registerTranslations.en;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async () => {
    if (
      !name.trim() ||
      !email.trim() ||
      !mobile.trim() ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert(
        tr.missingTitle,
        tr.missingMessage
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert(
        tr.invalidEmailTitle,
        tr.invalidEmailMessage
      );
      return;
    }

    if (!/^[0-9]{10}$/.test(mobile.trim())) {
      Alert.alert(
        tr.invalidMobileTitle,
        tr.invalidMobileMessage
      );
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        tr.weakPasswordTitle,
        tr.weakPasswordMessage
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        tr.mismatchTitle,
        tr.mismatchMessage
      );
      return;
    }

    try {
      setLoading(true);

      const result = await register({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        mobile: mobile.trim(),
        password
      });

      Alert.alert(
        tr.successTitle,
        tr.successMessage,
        [
          {
            text: tr.continue,
            onPress: () => {
              if (!(result.token || result.accessToken)) {
                navigation.replace("Login");
              }
            }
          }
        ]
      );
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        tr.failedMessage;

      Alert.alert(
        tr.failedTitle,
        message
      );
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
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons
            name="arrow-back"
            size={23}
            color={COLORS.text}
          />
        </TouchableOpacity>

        {/* Logo and Heading */}
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Ionicons
              name="leaf"
              size={38}
              color={COLORS.white}
            />
          </View>

          <Text style={styles.heading}>
            {tr.heading}
          </Text>

          <Text style={styles.subtitle}>
            {tr.subtitle}
          </Text>
        </View>

        {/* Registration Form */}
        <View style={styles.formContainer}>
          <CustomInput
            label={tr.fullName}
            value={name}
            onChangeText={setName}
            placeholder={tr.namePlaceholder}
            autoCapitalize="words"
          />

          <CustomInput
            label={tr.email}
            value={email}
            onChangeText={setEmail}
            placeholder={tr.emailPlaceholder}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <CustomInput
            label={tr.mobile}
            value={mobile}
            onChangeText={(value) =>
              setMobile(
                value.replace(/[^0-9]/g, "").slice(0, 10)
              )
            }
            placeholder={tr.mobilePlaceholder}
            keyboardType="phone-pad"
            maxLength={10}
          />

          {/* Password */}
          <View>
            <CustomInput
              label={tr.password}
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

          {/* Confirm Password */}
          <CustomInput
            label={tr.confirmPassword}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder={tr.confirmPlaceholder}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
          />

          <CustomButton
            title={tr.createAccount}
            onPress={handleRegister}
            loading={loading}
          />

          {/* Login Navigation */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>
              {tr.loginQuestion}
            </Text>

            <TouchableOpacity
              onPress={() => navigation.navigate("Login")}
            >
              <Text style={styles.loginLink}>
                {" "}{tr.login}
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
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 30
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 25
  },

  logoCircle: {
    width: 70,
    height: 70,
    borderRadius: 23,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15
  },

  heading: {
    fontSize: 26,
    fontWeight: "800",
    color: COLORS.text
  },

  subtitle: {
    fontSize: 13,
    color: COLORS.secondaryText,
    marginTop: 7,
    textAlign: "center"
  },

  formContainer: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  passwordToggle: {
    position: "absolute",
    right: 15,
    top: 38,
    padding: 5
  },

  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: 18
  },

  loginText: {
    fontSize: 13,
    color: COLORS.secondaryText
  },

  loginLink: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: "700"
  },

  footer: {
    textAlign: "center",
    fontSize: 12,
    color: COLORS.secondaryText,
    marginTop: 25
  }
});
