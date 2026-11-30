
import React, { useState, useCallback } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  RefreshControl
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useTranslation } from "react-i18next";

import COLORS from "../constants/colors";
import Header from "../components/Header";
import CustomInput from "../components/CustomInput";
import api from "../services/api";

const translations = {
  en: {
    title: "Weather Updates",
    subtitle: "Weather information for your farm",
    searchLocation: "Search Your Location",
    enterCity: "Enter city name",
    checkWeather: "Check Weather",
    loading: "Loading weather information...",
    details: "Weather Details",
    humidity: "Humidity",
    windSpeed: "Wind Speed",
    temperature: "Temperature",
    feelsLike: "Feels Like",
    farmingRecommendation: "Farming Recommendation",
    disclaimer: "Weather information depends on the connected weather API. Farming recommendations are general guidance and should be adjusted to your crop and local conditions.",
    noData: "No Weather Data",
    noDataDescription: "Search for a city to view its current weather.",
    cityRequired: "City Required",
    cityMessage: "Please enter a city name.",
    weatherError: "Weather Error",
    fetchError: "Unable to load weather information. Please try again.",
    rainy: "Rainy Weather",
    rainyAdvice: "Check field drainage and avoid unnecessary irrigation. Protect harvested crops from moisture.",
    hot: "High Temperature",
    hotAdvice: "Monitor soil moisture and irrigate crops at suitable times. Watch for signs of heat stress.",
    humid: "High Humidity",
    humidAdvice: "Monitor crops for fungal diseases and maintain proper field ventilation.",
    suitable: "Suitable Weather",
    suitableAdvice: "Continue regular crop monitoring and follow your planned irrigation and farming schedule.",
    conditions: {
      rain: "Rain",
      drizzle: "Drizzle",
      cloud: "Cloudy",
      clear: "Clear",
      sunny: "Sunny",
      storm: "Thunderstorm",
      snow: "Snow",
      mist: "Mist",
      fog: "Fog",
      haze: "Haze"
    }
  },

  mr: {
    title: "हवामान अपडेट",
    subtitle: "तुमच्या शेतीसाठी हवामानाची माहिती",
    searchLocation: "तुमचे ठिकाण शोधा",
    enterCity: "शहराचे नाव टाका",
    checkWeather: "हवामान तपासा",
    loading: "हवामानाची माहिती लोड होत आहे...",
    details: "हवामानाची माहिती",
    humidity: "आर्द्रता",
    windSpeed: "वाऱ्याचा वेग",
    temperature: "तापमान",
    feelsLike: "जाणवणारे तापमान",
    farmingRecommendation: "शेतीसाठी सल्ला",
    disclaimer: "हवामानाची माहिती जोडलेल्या हवामान API वर अवलंबून असते. शेतीविषयक सूचना सामान्य मार्गदर्शन आहेत. त्या तुमचे पीक आणि स्थानिक परिस्थितीनुसार वापरा.",
    noData: "हवामानाची माहिती उपलब्ध नाही",
    noDataDescription: "सध्याचे हवामान पाहण्यासाठी शहर शोधा.",
    cityRequired: "शहराचे नाव आवश्यक आहे",
    cityMessage: "कृपया शहराचे नाव टाका.",
    weatherError: "हवामान त्रुटी",
    fetchError: "हवामानाची माहिती मिळू शकली नाही. कृपया पुन्हा प्रयत्न करा.",
    rainy: "पावसाळी हवामान",
    rainyAdvice: "शेतातील पाण्याचा निचरा तपासा आणि अनावश्यक सिंचन टाळा. काढणी केलेल्या पिकांचे ओलाव्यापासून संरक्षण करा.",
    hot: "उच्च तापमान",
    hotAdvice: "जमिनीतील ओलावा तपासा आणि योग्य वेळी पिकांना पाणी द्या. उष्णतेमुळे पिकांवर होणाऱ्या परिणामांकडे लक्ष द्या.",
    humid: "जास्त आर्द्रता",
    humidAdvice: "पिकांवर बुरशीजन्य रोगांची लक्षणे तपासा आणि शेतात योग्य हवा खेळती ठेवा.",
    suitable: "अनुकूल हवामान",
    suitableAdvice: "पिकांची नियमित तपासणी सुरू ठेवा आणि नियोजित सिंचन व शेतीच्या वेळापत्रकाचे पालन करा.",
    conditions: {
      rain: "पाऊस",
      drizzle: "रिमझिम पाऊस",
      cloud: "ढगाळ",
      clear: "निरभ्र",
      sunny: "उन्हाळी",
      storm: "वादळी पाऊस",
      snow: "बर्फवृष्टी",
      mist: "धुके",
      fog: "दाट धुके",
      haze: "धुरकट वातावरण"
    }
  },

  hi: {
    title: "मौसम अपडेट",
    subtitle: "आपके खेत के लिए मौसम की जानकारी",
    searchLocation: "अपना स्थान खोजें",
    enterCity: "शहर का नाम दर्ज करें",
    checkWeather: "मौसम जांचें",
    loading: "मौसम की जानकारी लोड हो रही है...",
    details: "मौसम का विवरण",
    humidity: "नमी",
    windSpeed: "हवा की गति",
    temperature: "तापमान",
    feelsLike: "महसूस होने वाला तापमान",
    farmingRecommendation: "खेती के लिए सुझाव",
    disclaimer: "मौसम की जानकारी जुड़े हुए मौसम API पर निर्भर करती है। खेती के सुझाव सामान्य मार्गदर्शन हैं। इन्हें अपनी फसल और स्थानीय परिस्थितियों के अनुसार अपनाएं।",
    noData: "मौसम की जानकारी उपलब्ध नहीं है",
    noDataDescription: "वर्तमान मौसम देखने के लिए शहर खोजें।",
    cityRequired: "शहर का नाम आवश्यक है",
    cityMessage: "कृपया शहर का नाम दर्ज करें।",
    weatherError: "मौसम संबंधी त्रुटि",
    fetchError: "मौसम की जानकारी लोड नहीं हो सकी। कृपया पुनः प्रयास करें।",
    rainy: "बारिश का मौसम",
    rainyAdvice: "खेत में पानी की निकासी जांचें और अनावश्यक सिंचाई से बचें। कटी हुई फसल को नमी से बचाएं।",
    hot: "अधिक तापमान",
    hotAdvice: "मिट्टी की नमी पर नजर रखें और उचित समय पर फसलों की सिंचाई करें। गर्मी के तनाव के लक्षणों पर ध्यान दें।",
    humid: "अधिक नमी",
    humidAdvice: "फसलों में फफूंद रोगों के लक्षणों पर नजर रखें और खेत में उचित हवा का आवागमन बनाए रखें।",
    suitable: "अनुकूल मौसम",
    suitableAdvice: "फसलों की नियमित निगरानी जारी रखें और अपनी सिंचाई तथा खेती की योजना का पालन करें।",
    conditions: {
      rain: "बारिश",
      drizzle: "हल्की बारिश",
      cloud: "बादल छाए हुए",
      clear: "साफ मौसम",
      sunny: "धूप",
      storm: "आंधी-तूफान",
      snow: "बर्फबारी",
      mist: "धुंध",
      fog: "कोहरा",
      haze: "धुंधला मौसम"
    }
  }
};

export default function WeatherScreen({ navigation }) {
  const { i18n } = useTranslation();

  const language = (
    i18n.resolvedLanguage || i18n.language || "en"
  ).split("-")[0];

  const labels = translations[language] || translations.en;

  const [city, setCity] = useState("Nashik");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const fetchWeather = async (cityName = city) => {
    if (!cityName.trim()) {
      Alert.alert(labels.cityRequired, labels.cityMessage);
      setRefreshing(false);
      return;
    }

    try {
      setLoading(true);

      const response = await api.get("/weather/current", {
        params: {
          city: cityName.trim()
        }
      });

      const data = response.data.weather || response.data;

      setWeather(data);

    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        labels.fetchError;

      Alert.alert(labels.weatherError, message);

    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchWeather("Nashik");
    }, [])
  );

  const handleSearch = () => {
    fetchWeather(city);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchWeather(city);
  };

  const getWeatherValue = (...values) => {
    const value = values.find(
      (item) => item !== undefined && item !== null
    );

    return value !== undefined ? value : "--";
  };

  const temperature = getWeatherValue(
    weather?.temperature,
    weather?.temp,
    weather?.main?.temp
  );

  const humidity = getWeatherValue(
    weather?.humidity,
    weather?.main?.humidity
  );

  const windSpeed = getWeatherValue(
    weather?.windSpeed,
    weather?.wind_speed,
    weather?.wind?.speed
  );

  const condition = getWeatherValue(
    weather?.condition,
    weather?.description,
    weather?.weather?.[0]?.description
  );

  const weatherIcon = getWeatherValue(
    weather?.icon,
    weather?.weather?.[0]?.main
  );

  const feelsLike = getWeatherValue(
    weather?.feelsLike,
    weather?.feels_like,
    weather?.main?.feels_like
  );

  const getLocalizedCondition = () => {
    const value = String(condition).toLowerCase();

    if (value.includes("drizzle")) return labels.conditions.drizzle;
    if (value.includes("rain")) return labels.conditions.rain;
    if (value.includes("storm")) return labels.conditions.storm;
    if (value.includes("snow")) return labels.conditions.snow;
    if (value.includes("cloud")) return labels.conditions.cloud;
    if (value.includes("clear")) return labels.conditions.clear;
    if (value.includes("sun")) return labels.conditions.sunny;
    if (value.includes("mist")) return labels.conditions.mist;
    if (value.includes("fog")) return labels.conditions.fog;
    if (value.includes("haze")) return labels.conditions.haze;

    return String(condition);
  };

  const getWeatherIcon = () => {
    const value = String(weatherIcon).toLowerCase();

    if (value.includes("rain")) return "rainy-outline";
    if (value.includes("cloud")) return "cloud-outline";
    if (value.includes("storm")) return "thunderstorm-outline";
    if (value.includes("snow")) return "snow-outline";

    if (value.includes("clear") || value.includes("sun")) {
      return "sunny-outline";
    }

    return "partly-sunny-outline";
  };

  const WeatherInfoCard = ({ icon, title, value, unit }) => (
    <View style={styles.infoCard}>
      <View style={styles.infoIcon}>
        <Ionicons
          name={icon}
          size={23}
          color={COLORS.primary}
        />
      </View>

      <Text style={styles.infoTitle}>{title}</Text>

      <Text style={styles.infoValue}>
        {value}
        <Text style={styles.infoUnit}> {unit}</Text>
      </Text>
    </View>
  );

  const getFarmingAdvice = () => {
    const temp = Number(temperature);
    const humidityValue = Number(humidity);
    const conditionText = String(condition).toLowerCase();

    if (conditionText.includes("rain")) {
      return {
        title: labels.rainy,
        description: labels.rainyAdvice,
        icon: "rainy-outline"
      };
    }

    if (!Number.isNaN(temp) && temp >= 35) {
      return {
        title: labels.hot,
        description: labels.hotAdvice,
        icon: "sunny-outline"
      };
    }

    if (!Number.isNaN(humidityValue) && humidityValue >= 80) {
      return {
        title: labels.humid,
        description: labels.humidAdvice,
        icon: "water-outline"
      };
    }

    return {
      title: labels.suitable,
      description: labels.suitableAdvice,
      icon: "leaf-outline"
    };
  };

  const advice = getFarmingAdvice();

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[COLORS.primary]}
          />
        }
      >
        <Header
          title={labels.title}
          subtitle={labels.subtitle}
          onBack={() => navigation.goBack()}
        />

        <View style={styles.searchCard}>
          <Text style={styles.searchTitle}>
            {labels.searchLocation}
          </Text>

          <CustomInput
            value={city}
            onChangeText={setCity}
            placeholder={labels.enterCity}
            autoCapitalize="words"
          />

          <TouchableOpacity
            style={styles.searchButton}
            onPress={handleSearch}
            disabled={loading}
          >
            <Ionicons
              name="search"
              size={18}
              color={COLORS.white}
            />

            <Text style={styles.searchButtonText}>
              {labels.checkWeather}
            </Text>
          </TouchableOpacity>
        </View>

        {loading && !refreshing ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator
              size="large"
              color={COLORS.primary}
            />

            <Text style={styles.loadingText}>
              {labels.loading}
            </Text>
          </View>
        ) : weather ? (
          <>
            <View style={styles.weatherCard}>
              <Text style={styles.locationText}>
                <Ionicons
                  name="location"
                  size={15}
                  color={COLORS.white}
                />{" "}
                {weather.city || weather.name || city}
              </Text>

              <Ionicons
                name={getWeatherIcon()}
                size={70}
                color="#FFD166"
                style={styles.weatherIcon}
              />

              <Text style={styles.temperature}>
                {temperature}
                {"°C"}
              </Text>

              <Text style={styles.condition}>
                {getLocalizedCondition()}
              </Text>

              <Text style={styles.feelsLike}>
                {labels.feelsLike} {feelsLike}°C
              </Text>
            </View>

            <Text style={styles.sectionTitle}>
              {labels.details}
            </Text>

            <View style={styles.infoGrid}>
              <WeatherInfoCard
                icon="water-outline"
                title={labels.humidity}
                value={humidity}
                unit="%"
              />

              <WeatherInfoCard
                icon="speedometer-outline"
                title={labels.windSpeed}
                value={windSpeed}
                unit="m/s"
              />

              <WeatherInfoCard
                icon="thermometer-outline"
                title={labels.temperature}
                value={temperature}
                unit="°C"
              />

              <WeatherInfoCard
                icon="sunny-outline"
                title={labels.feelsLike}
                value={feelsLike}
                unit="°C"
              />
            </View>

            <Text style={styles.sectionTitle}>
              {labels.farmingRecommendation}
            </Text>

            <View style={styles.adviceCard}>
              <View style={styles.adviceIcon}>
                <Ionicons
                  name={advice.icon}
                  size={27}
                  color={COLORS.primary}
                />
              </View>

              <View style={styles.adviceContent}>
                <Text style={styles.adviceTitle}>
                  {advice.title}
                </Text>

                <Text style={styles.adviceDescription}>
                  {advice.description}
                </Text>
              </View>
            </View>

            <Text style={styles.disclaimer}>
              {labels.disclaimer}
            </Text>
          </>
        ) : (
          <View style={styles.emptyCard}>
            <Ionicons
              name="cloud-outline"
              size={55}
              color={COLORS.placeholder}
            />

            <Text style={styles.emptyTitle}>
              {labels.noData}
            </Text>

            <Text style={styles.emptyDescription}>
              {labels.noDataDescription}
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },

  content: {
    padding: 18,
    paddingBottom: 35
  },

  searchCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 18
  },

  searchTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 12
  },

  searchButton: {
    backgroundColor: COLORS.primary,
    padding: 13,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8
  },

  searchButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "700"
  },

  loadingContainer: {
    padding: 45,
    alignItems: "center"
  },

  loadingText: {
    color: COLORS.secondaryText,
    marginTop: 12,
    fontSize: 13
  },

  weatherCard: {
    backgroundColor: COLORS.weather,
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginBottom: 22
  },

  locationText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "700"
  },

  weatherIcon: {
    marginTop: 18,
    marginBottom: 5
  },

  temperature: {
    color: COLORS.white,
    fontSize: 48,
    fontWeight: "800"
  },

  condition: {
    color: COLORS.white,
    fontSize: 16,
    textTransform: "capitalize",
    marginTop: 5
  },

  feelsLike: {
    color: "#E3F2FD",
    fontSize: 12,
    marginTop: 8
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 13,
    marginTop: 5
  },

  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 22
  },

  infoCard: {
    width: "48%",
    flexGrow: 1,
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  infoIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12
  },

  infoTitle: {
    fontSize: 12,
    color: COLORS.secondaryText
  },

  infoValue: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.text,
    marginTop: 5
  },

  infoUnit: {
    fontSize: 11,
    fontWeight: "500",
    color: COLORS.secondaryText
  },

  adviceCard: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center"
  },

  adviceIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center"
  },

  adviceContent: {
    flex: 1,
    marginLeft: 13
  },

  adviceTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: COLORS.primaryDark,
    marginBottom: 6
  },

  adviceDescription: {
    fontSize: 12,
    lineHeight: 19,
    color: COLORS.secondaryText
  },

  disclaimer: {
    color: COLORS.secondaryText,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 16
  },

  emptyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 35,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border
  },

  emptyTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "800",
    marginTop: 15
  },

  emptyDescription: {
    color: COLORS.secondaryText,
    fontSize: 12,
    textAlign: "center",
    marginTop: 7
  }
});
