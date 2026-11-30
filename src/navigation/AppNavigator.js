
import React from "react";

import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet
} from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

import COLORS from "../constants/colors";
import { useAuth } from "../context/AuthContext";

// Authentication Screens
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";

// Main Screens
import HomeScreen from "../screens/HomeScreen";
import DashboardScreen from "../screens/DashboardScreen";
import CropsScreen from "../screens/CropsScreen";
import ProfileScreen from "../screens/ProfileScreen";
import EventScreen from "../screens/EventScreen";

// Other Screens
import AddCropScreen from "../screens/AddCropScreen";
import CropDetailsScreen from "../screens/CropDetailsScreen";
import AssistantScreen from "../screens/AssistantScreen";
import DiseaseScreen from "../screens/DiseaseScreen";
import WeatherScreen from "../screens/WeatherScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Navigation translations
const navigationTranslations = {
  en: {
    home: "Home",
    dashboard: "Dashboard",
    crops: "Crops",
    events: "Events",
    profile: "Profile",
    loading: "Loading..."
  },

  mr: {
    home: "मुख्यपृष्ठ",
    dashboard: "डॅशबोर्ड",
    crops: "पिके",
    events: "कार्यक्रम",
    profile: "प्रोफाइल",
    loading: "लोड होत आहे..."
  },

  hi: {
    home: "होम",
    dashboard: "डैशबोर्ड",
    crops: "फसलें",
    events: "कार्यक्रम",
    profile: "प्रोफ़ाइल",
    loading: "लोड हो रहा है..."
  }
};

// Loading Screen
function LoadingScreen() {
  const { i18n } = useTranslation();

  const language = (
    i18n.resolvedLanguage || i18n.language || "en"
  ).split("-")[0];

  const t =
    navigationTranslations[language] ||
    navigationTranslations.en;

  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator
        size="large"
        color={COLORS.primary}
      />

      <Text style={styles.loadingText}>
        {t.loading}
      </Text>
    </View>
  );
}

// Bottom Tab Navigation
function MainTabs() {
  const { i18n } = useTranslation();

  const language = (
    i18n.resolvedLanguage || i18n.language || "en"
  ).split("-")[0];

  const t =
    navigationTranslations[language] ||
    navigationTranslations.en;

  const tabLabels = {
    Home: t.home,
    Dashboard: t.dashboard,
    Crops: t.crops,
    Events: t.events,
    Profile: t.profile
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.secondaryText,

        tabBarStyle: {
          height: 65,
          paddingBottom: 8,
          paddingTop: 6,
          backgroundColor: COLORS.white,
          borderTopColor: COLORS.border
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600"
        },

        tabBarLabel: tabLabels[route.name],

        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Dashboard") {
            iconName = focused
              ? "grid"
              : "grid-outline";
          } else if (route.name === "Crops") {
            iconName = focused
              ? "leaf"
              : "leaf-outline";
          } else if (route.name === "Events") {
            iconName = focused
              ? "calendar"
              : "calendar-outline";
          } else if (route.name === "Profile") {
            iconName = focused
              ? "person"
              : "person-outline";
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        }
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
      />

      <Tab.Screen
        name="Crops"
        component={CropsScreen}
      />

      <Tab.Screen
        name="Events"
        component={EventScreen}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
}

// Authentication Navigation
function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
      />

      <Stack.Screen
        name="Register"
        component={RegisterScreen}
      />
    </Stack.Navigator>
  );
}

// Main Application Navigation
function AppStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={MainTabs}
      />

      <Stack.Screen
        name="AddCrop"
        component={AddCropScreen}
      />

      <Stack.Screen
        name="CropDetails"
        component={CropDetailsScreen}
      />

      <Stack.Screen
        name="Assistant"
        component={AssistantScreen}
      />

      <Stack.Screen
        name="Disease"
        component={DiseaseScreen}
      />

      <Stack.Screen
        name="Weather"
        component={WeatherScreen}
      />
    </Stack.Navigator>
  );
}

// Root Navigation
export default function AppNavigator() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? (
        <AppStack />
      ) : (
        <AuthStack />
      )}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background
  },

  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: COLORS.secondaryText
  }
});
