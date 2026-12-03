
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
import ProfileScreen from "../screens/ProfileScreen";
import EventScreen from "../screens/EventScreen";
import MarketScreen from "../screens/MarketScreen";
import MarketPriceScreen from "../screens/MarketPriceScreen";

// Crop Screens
import CropsScreen from "../screens/CropsScreen";
import AddCropScreen from "../screens/AddCropScreen";
import CropDetailsScreen from "../screens/CropDetailsScreen";

// Other Screens
import AssistantScreen from "../screens/AssistantScreen";
import DiseaseScreen from "../screens/DiseaseScreen";
import WeatherScreen from "../screens/WeatherScreen";

// Farm Finance Screens
import FarmFinanceScreen from "../screens/FarmFinanceScreen";
import AddFarmTransactionScreen from "../screens/AddFarmTransactionScreen";

// Government Schemes Screens
import GovernmentSchemesScreen from "../screens/GovernmentSchemesScreen";
import GovernmentSchemeDetailsScreen from "../screens/GovernmentSchemeDetailsScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const navigationTranslations = {
  en: {
    home: "Home",
    dashboard: "Dashboard",
    events: "Events",
    market: "Market",
    profile: "Profile",
    loading: "Loading..."
  },

  mr: {
    home: "मुख्यपृष्ठ",
    dashboard: "डॅशबोर्ड",
    events: "कार्यक्रम",
    market: "बाजारभाव",
    profile: "प्रोफाइल",
    loading: "लोड होत आहे..."
  },

  hi: {
    home: "होम",
    dashboard: "डैशबोर्ड",
    events: "कार्यक्रम",
    market: "मंडी भाव",
    profile: "प्रोफ़ाइल",
    loading: "लोड हो रहा है..."
  }
};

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
    Events: t.events,
    Market: t.market,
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
          fontSize: 10,
          fontWeight: "600"
        },

        tabBarLabel: tabLabels[route.name],

        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Dashboard") {
            iconName = focused ? "grid" : "grid-outline";
          } else if (route.name === "Events") {
            iconName = focused ? "calendar" : "calendar-outline";
          } else if (route.name === "Market") {
            iconName = focused ? "pricetag" : "pricetag-outline";
          } else if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline";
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
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Events" component={EventScreen} />
      <Tab.Screen name="Market" component={MarketScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// Authentication Navigation
function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

// Main Application Navigation
function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="MainTabs"
        component={MainTabs}
      />

      {/* Crop Management */}
      <Stack.Screen name="Crops" component={CropsScreen} />
      <Stack.Screen name="AddCrop" component={AddCropScreen} />
      <Stack.Screen name="CropDetails" component={CropDetailsScreen} />

      {/* Other Features */}
      <Stack.Screen name="Assistant" component={AssistantScreen} />
      <Stack.Screen name="Disease" component={DiseaseScreen} />
      <Stack.Screen name="Weather" component={WeatherScreen} />
      <Stack.Screen name="MarketPrices" component={MarketPriceScreen} />

      {/* Farm Finance */}
      <Stack.Screen
        name="FarmFinance"
        component={FarmFinanceScreen}
      />

      <Stack.Screen
        name="AddFarmTransaction"
        component={AddFarmTransactionScreen}
      />

      {/* Government Schemes */}
      <Stack.Screen
        name="GovernmentSchemes"
        component={GovernmentSchemesScreen}
      />

      <Stack.Screen
        name="GovernmentSchemeDetails"
        component={GovernmentSchemeDetailsScreen}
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
      {isAuthenticated ? <AppStack /> : <AuthStack />}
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
