
import React from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

import COLORS from "../constants/colors";
import Header from "../components/Header";
import { useAuth } from "../context/AuthContext";

const translations = {
  en: {
    greeting: "Good day,",
    farmer: "Farmer",
    headerSubtitle: "Let's make your farm more productive.",
    bannerTitle: "Smart Farming Starts Here",
    bannerDescription:
      "Get AI-powered farming guidance and make better decisions for your crops.",
    askAI: "Ask AI Assistant",
    sectionTitle: "Farm Management",
    sectionSubtitle: "Everything you need in one place",
    features: {
      crops: "My Crops",
      cropsSubtitle: "Manage your crops",
      assistant: "AI Assistant",
      assistantSubtitle: "Ask farming questions",
      disease: "Disease Detection",
      diseaseSubtitle: "Check crop diseases",
      weather: "Weather",
      weatherSubtitle: "Check weather updates",
      finance: "Farm Finance",
      financeSubtitle: "Track income and expenses",
      schemes: "Government Schemes",
      schemesSubtitle: "Explore farmer benefits"
    },
    tipTitle: "Farming Tip",
    tipDescription:
      "Regularly monitor soil moisture and crop health. Timely irrigation can help improve crop growth and reduce water waste.",
    footer: "Smart Farming Assistant • Grow Better 🌱"
  },

  mr: {
    greeting: "नमस्कार,",
    farmer: "शेतकरी",
    headerSubtitle: "चला, आपल्या शेतीची उत्पादकता वाढवूया.",
    bannerTitle: "स्मार्ट शेतीची सुरुवात येथे होते",
    bannerDescription:
      "AI च्या मदतीने शेतीविषयक मार्गदर्शन मिळवा आणि पिकांसाठी चांगले निर्णय घ्या.",
    askAI: "AI सहाय्यकाला विचारा",
    sectionTitle: "शेती व्यवस्थापन",
    sectionSubtitle: "शेतीसाठी आवश्यक सर्व सुविधा एकाच ठिकाणी",
    features: {
      crops: "माझी पिके",
      cropsSubtitle: "आपली पिके व्यवस्थापित करा",
      assistant: "AI सहाय्यक",
      assistantSubtitle: "शेतीविषयक प्रश्न विचारा",
      disease: "रोग ओळख",
      diseaseSubtitle: "पिकांचे रोग तपासा",
      weather: "हवामान",
      weatherSubtitle: "हवामानाची माहिती तपासा",
      finance: "शेती आर्थिक नोंद",
      financeSubtitle: "उत्पन्न आणि खर्च नोंदवा",
      schemes: "शासकीय योजना",
      schemesSubtitle: "शेतकऱ्यांसाठी लाभ जाणून घ्या"
    },
    tipTitle: "शेतीविषयक सल्ला",
    tipDescription:
      "जमिनीतील ओलावा आणि पिकांच्या आरोग्यावर नियमित लक्ष ठेवा. योग्य वेळी पाणी दिल्याने पिकांची वाढ सुधारते आणि पाण्याची बचत होते.",
    footer: "स्मार्ट फार्मिंग असिस्टंट • प्रगत शेती 🌱"
  },

  hi: {
    greeting: "नमस्कार,",
    farmer: "किसान",
    headerSubtitle: "आइए, अपनी खेती को अधिक उत्पादक बनाएं।",
    bannerTitle: "स्मार्ट खेती की शुरुआत यहां से",
    bannerDescription:
      "AI की मदद से खेती की जानकारी प्राप्त करें और अपनी फसलों के लिए बेहतर निर्णय लें।",
    askAI: "AI सहायक से पूछें",
    sectionTitle: "खेती प्रबंधन",
    sectionSubtitle: "खेती के लिए सभी सुविधाएं एक ही जगह",
    features: {
      crops: "मेरी फसलें",
      cropsSubtitle: "अपनी फसलों का प्रबंधन करें",
      assistant: "AI सहायक",
      assistantSubtitle: "खेती से जुड़े सवाल पूछें",
      disease: "रोग पहचान",
      diseaseSubtitle: "फसलों के रोग जांचें",
      weather: "मौसम",
      weatherSubtitle: "मौसम की जानकारी देखें",
      finance: "खेती का हिसाब",
      financeSubtitle: "आय और खर्च का हिसाब रखें",
      schemes: "सरकारी योजनाएं",
      schemesSubtitle: "किसान योजनाओं के लाभ जानें"
    },
    tipTitle: "खेती का सुझाव",
    tipDescription:
      "मिट्टी की नमी और फसलों के स्वास्थ्य की नियमित जांच करें। समय पर सिंचाई करने से फसलों की वृद्धि बेहतर होती है और पानी की बचत होती है।",
    footer: "स्मार्ट फार्मिंग असिस्टेंट • बेहतर खेती 🌱"
  }
};

const features = [
  {
    key: "crops",
    icon: "leaf",
    color: "#16803C",
    background: "#E7F5EA",
    screen: "Crops"
  },
  {
    key: "assistant",
    icon: "chatbubbles",
    color: "#805AD5",
    background: "#F0EAFE",
    screen: "Assistant"
  },
  {
    key: "disease",
    icon: "scan",
    color: "#D97706",
    background: "#FFF4DF",
    screen: "Disease"
  },
  {
    key: "weather",
    icon: "cloud",
    color: "#1976D2",
    background: "#E5F2FF",
    screen: "Weather"
  },
  {
    key: "finance",
    icon: "wallet",
    color: "#0D9488",
    background: "#DDF7F2",
    screen: "FarmFinance"
  },
  {
    key: "schemes",
    icon: "ribbon",
    color: "#7C3AED",
    background: "#F1EAFE",
    screen: "GovernmentSchemes"
  }
];

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const { i18n } = useTranslation();

  const language = (
    i18n.resolvedLanguage ||
    i18n.language ||
    "en"
  ).split("-")[0];

  const t = translations[language] || translations.en;

  const farmerName = user?.name || t.farmer;

  const FeatureCard = ({ item }) => (
    <TouchableOpacity
      style={styles.featureCard}
      activeOpacity={0.8}
      onPress={() => navigation.navigate(item.screen)}
    >
      <View
        style={[
          styles.featureIcon,
          { backgroundColor: item.background }
        ]}
      >
        <Ionicons
          name={item.icon}
          size={27}
          color={item.color}
        />
      </View>

      <Text style={styles.featureTitle}>
        {t.features[item.key]}
      </Text>

      <Text style={styles.featureSubtitle}>
        {t.features[`${item.key}Subtitle`]}
      </Text>

      <View style={styles.featureArrow}>
        <Ionicons
          name="arrow-forward"
          size={17}
          color={COLORS.secondaryText}
        />
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >

      {/* Farmer Greeting */}
      <View style={styles.header}>
        <View style={styles.greetingContainer}>
          <Text style={styles.greeting}>
            {t.greeting}
          </Text>

          <Text style={styles.farmerName}>
            {farmerName} 👋
          </Text>

          <Text style={styles.headerSubtitle}>
            {t.headerSubtitle}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => navigation.navigate("Profile")}
        >
          <Ionicons
            name="person"
            size={24}
            color={COLORS.primary}
          />
        </TouchableOpacity>
      </View>

      {/* Welcome Banner */}
      <View style={styles.banner}>
        <View style={styles.bannerTextContainer}>
          <Text style={styles.bannerTitle}>
            {t.bannerTitle}
          </Text>

          <Text style={styles.bannerDescription}>
            {t.bannerDescription}
          </Text>

          <TouchableOpacity
            style={styles.bannerButton}
            onPress={() => navigation.navigate("Assistant")}
          >
            <Text style={styles.bannerButtonText}>
              {t.askAI}
            </Text>

            <Ionicons
              name="arrow-forward"
              size={16}
              color={COLORS.primaryDark}
            />
          </TouchableOpacity>
        </View>

        <Ionicons
          name="leaf"
          size={75}
          color="#BCE7C4"
        />
      </View>

      {/* Features */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          {t.sectionTitle}
        </Text>

        <Text style={styles.sectionSubtitle}>
          {t.sectionSubtitle}
        </Text>
      </View>

      <View style={styles.featureGrid}>
        {features.map((item) => (
          <FeatureCard
            key={item.key}
            item={item}
          />
        ))}
      </View>

      {/* Quick Tip */}
      <View style={styles.tipCard}>
        <View style={styles.tipHeader}>
          <Ionicons
            name="bulb"
            size={22}
            color={COLORS.warning}
          />

          <Text style={styles.tipTitle}>
            {t.tipTitle}
          </Text>
        </View>

        <Text style={styles.tipDescription}>
          {t.tipDescription}
        </Text>
      </View>

      {/* Footer */}
      <Text style={styles.footer}>
        {t.footer}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },

  content: {
    padding: 20,
    paddingBottom: 35
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
    marginTop:30
  },

  greetingContainer: {
    flex: 1,
    minWidth: 0,
    marginRight: 10
  },

  greeting: {
    fontSize: 14,
    color: COLORS.secondaryText
  },

  farmerName: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.text,
    marginTop: 3
  },

  headerSubtitle: {
    fontSize: 12,
    color: COLORS.secondaryText,
    marginTop: 5
  },

  profileButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: COLORS.primaryLight,
    justifyContent: "center",
    alignItems: "center"
  },

  banner: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 28
  },

  bannerTextContainer: {
    flex: 1,
    marginRight: 8
  },

  bannerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.white
  },

  bannerDescription: {
    fontSize: 12,
    color: "#E2F4E5",
    lineHeight: 19,
    marginTop: 9,
    marginBottom: 15
  },

  bannerButton: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start"
  },

  bannerButtonText: {
    color: COLORS.primaryDark,
    fontSize: 12,
    fontWeight: "700",
    marginRight: 7
  },

  sectionHeader: {
    marginBottom: 16
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: COLORS.text
  },

  sectionSubtitle: {
    fontSize: 12,
    color: COLORS.secondaryText,
    marginTop: 5
  },

  featureGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between"
  },

  featureCard: {
    width: "48%",
    minHeight: 155,
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 15,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  featureIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12
  },

  featureTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text
  },

  featureSubtitle: {
    fontSize: 11,
    color: COLORS.secondaryText,
    marginTop: 5
  },

  featureArrow: {
    position: "absolute",
    right: 13,
    bottom: 13
  },

  tipCard: {
    backgroundColor: "#FFF9E9",
    borderRadius: 16,
    padding: 17,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#F5E8C6"
  },

  tipHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 9
  },

  tipTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
    marginLeft: 8
  },

  tipDescription: {
    fontSize: 12,
    lineHeight: 19,
    color: "#665B42"
  },

  footer: {
    textAlign: "center",
    color: COLORS.secondaryText,
    fontSize: 11,
    marginTop: 25
  }
});
