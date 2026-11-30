
import React, { useCallback, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useTranslation } from "react-i18next";

import COLORS from "../constants/colors";
import Header from "../components/Header";
import CropCard from "../components/CropCard";
import CustomButton from "../components/CustomButton";
import api from "../services/api";

// Dashboard translations
const dashboardTranslations = {
  en: {
    farmDashboard: "Farm Dashboard",
    farmSubtitle: "Your farm at a glance",
    farmOverview: "Farm Overview",
    totalCrops: "Total Crops",
    totalAcres: "Total Acres",
    activeCrops: "Active Crops",
    quickActions: "Quick Actions",
    askAI: "Ask AI",
    checkDisease: "Check Disease",
    yourCrops: "Your Crops",
    viewAll: "View All",
    noCropsAdded: "No Crops Added Yet",
    startManaging: "Start managing your farm by adding your first crop.",
    addFirstCrop: "Add Your First Crop",
    farmTip: "Farm Management Tip",
    farmTipDescription:
      "Keep your crop details updated to get more relevant farming recommendations.",
    location: "Your Farm"
  },

  mr: {
    farmDashboard: "शेती डॅशबोर्ड",
    farmSubtitle: "तुमच्या शेतीची संपूर्ण माहिती",
    farmOverview: "शेतीचा आढावा",
    totalCrops: "एकूण पिके",
    totalAcres: "एकूण एकर",
    activeCrops: "सक्रिय पिके",
    quickActions: "जलद सुविधा",
    askAI: "AI ला विचारा",
    checkDisease: "रोग तपासा",
    yourCrops: "तुमची पिके",
    viewAll: "सर्व पहा",
    noCropsAdded: "अद्याप पीक जोडलेले नाही",
    startManaging: "तुमचे पहिले पीक जोडून शेतीचे व्यवस्थापन सुरू करा.",
    addFirstCrop: "पहिले पीक जोडा",
    farmTip: "शेती व्यवस्थापन टिप",
    farmTipDescription:
      "अधिक योग्य शेतीविषयक मार्गदर्शन मिळवण्यासाठी पिकांची माहिती अद्ययावत ठेवा.",
    location: "तुमची शेती"
  },

  hi: {
    farmDashboard: "किसान डैशबोर्ड",
    farmSubtitle: "आपकी खेती की पूरी जानकारी",
    farmOverview: "खेती का विवरण",
    totalCrops: "कुल फसलें",
    totalAcres: "कुल एकड़",
    activeCrops: "सक्रिय फसलें",
    quickActions: "त्वरित सुविधाएं",
    askAI: "AI से पूछें",
    checkDisease: "रोग की जांच करें",
    yourCrops: "आपकी फसलें",
    viewAll: "सभी देखें",
    noCropsAdded: "अभी तक कोई फसल नहीं जोड़ी गई",
    startManaging: "अपनी पहली फसल जोड़कर खेती का प्रबंधन शुरू करें।",
    addFirstCrop: "अपनी पहली फसल जोड़ें",
    farmTip: "खेती प्रबंधन सुझाव",
    farmTipDescription:
      "बेहतर कृषि सुझाव पाने के लिए अपनी फसलों की जानकारी अपडेट रखें।",
    location: "आपका खेत"
  }
};

export default function DashboardScreen({ navigation }) {
  const { t, i18n } = useTranslation();

  const language = (i18n.resolvedLanguage || i18n.language || "en")
    .split("-")[0];

  const labels =
    dashboardTranslations[language] || dashboardTranslations.en;

  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchCrops = async () => {
    try {
      const response = await api.get("/crops");

      const cropData = response.data.crops || response.data;

      setCrops(Array.isArray(cropData) ? cropData : []);
    } catch (error) {
      console.log("Dashboard crop error:", error.message);
      setCrops([]);
    }
  };

  useFocusEffect(
    useCallback(() => {
      const loadDashboard = async () => {
        setLoading(true);
        await fetchCrops();
        setLoading(false);
      };

      loadDashboard();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchCrops();
    setRefreshing(false);
  };

  const totalArea = crops.reduce(
    (total, crop) =>
      total + Number(crop.area || crop.landArea || 0),
    0
  );

  const activeCrops = crops.filter(
    (crop) =>
      (crop.status || "Growing").toLowerCase() !== "harvested"
  ).length;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={[COLORS.primary]}
        />
      }
    >
      <Header
        title={labels.farmDashboard}
        subtitle={labels.farmSubtitle}
        rightIcon="notifications-outline"
        onRightPress={() => navigation.navigate("Profile")}
      />

      {/* Farm Overview */}
      <Text style={styles.sectionTitle}>
        {labels.farmOverview}
      </Text>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <View
            style={[
              styles.statIcon,
              { backgroundColor: "#E7F5EA" }
            ]}
          >
            <Ionicons
              name="leaf"
              size={23}
              color={COLORS.primary}
            />
          </View>

          <Text style={styles.statNumber}>
            {crops.length}
          </Text>

          <Text style={styles.statLabel}>
            {labels.totalCrops}
          </Text>
        </View>

        <View style={styles.statCard}>
          <View
            style={[
              styles.statIcon,
              { backgroundColor: "#E5F2FF" }
            ]}
          >
            <Ionicons
              name="resize"
              size={23}
              color="#1976D2"
            />
          </View>

          <Text style={styles.statNumber}>
            {totalArea.toFixed(1)}
          </Text>

          <Text style={styles.statLabel}>
            {labels.totalAcres}
          </Text>
        </View>

        <View style={styles.statCard}>
          <View
            style={[
              styles.statIcon,
              { backgroundColor: "#FFF4DF" }
            ]}
          >
            <Ionicons
              name="trending-up"
              size={23}
              color="#D97706"
            />
          </View>

          <Text style={styles.statNumber}>
            {activeCrops}
          </Text>

          <Text style={styles.statLabel}>
            {labels.activeCrops}
          </Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          {labels.quickActions}
        </Text>
      </View>

      <View style={styles.actionContainer}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate("AddCrop")}
        >
          <Ionicons
            name="add-circle"
            size={26}
            color={COLORS.primary}
          />

          <Text style={styles.actionText}>
            {t("addCrop")}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate("Assistant")}
        >
          <Ionicons
            name="chatbubbles"
            size={26}
            color={COLORS.assistant}
          />

          <Text style={styles.actionText}>
            {labels.askAI}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate("Disease")}
        >
          <Ionicons
            name="scan"
            size={26}
            color={COLORS.warning}
          />

          <Text style={styles.actionText}>
            {labels.checkDisease}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Crop List */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          {labels.yourCrops}
        </Text>

        <TouchableOpacity
          onPress={() => navigation.navigate("Crops")}
        >
          <Text style={styles.viewAll}>
            {labels.viewAll}
          </Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
          style={styles.loader}
        />
      ) : crops.length > 0 ? (
        crops.slice(0, 3).map((crop) => (
          <CropCard
            key={crop._id || crop.id}
            crop={crop}
            onPress={() => navigation.navigate("Crops")}
          />
        ))
      ) : (
        <View style={styles.emptyCard}>
          <Ionicons
            name="leaf-outline"
            size={40}
            color={COLORS.primary}
          />

          <Text style={styles.emptyTitle}>
            {labels.noCropsAdded}
          </Text>

          <Text style={styles.emptyDescription}>
            {labels.startManaging}
          </Text>

          <CustomButton
            title={labels.addFirstCrop}
            onPress={() => navigation.navigate("AddCrop")}
          />
        </View>
      )}

      {/* Farming Information */}
      <View style={styles.infoCard}>
        <Ionicons
          name="information-circle"
          size={24}
          color="#1976D2"
        />

        <View style={styles.infoTextContainer}>
          <Text style={styles.infoTitle}>
            {labels.farmTip}
          </Text>

          <Text style={styles.infoDescription}>
            {labels.farmTipDescription}
          </Text>
        </View>
      </View>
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

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 14
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 28
  },

  statCard: {
    width: "31.5%",
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  statIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10
  },

  statNumber: {
    fontSize: 21,
    fontWeight: "800",
    color: COLORS.text
  },

  statLabel: {
    fontSize: 10,
    color: COLORS.secondaryText,
    marginTop: 4
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14
  },

  viewAll: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: "700"
  },

  actionContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 28
  },

  actionCard: {
    width: "31.5%",
    minHeight: 90,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
    padding: 8
  },

  actionText: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.text,
    marginTop: 8,
    textAlign: "center"
  },

  loader: {
    marginVertical: 35
  },

  emptyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 22,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 12
  },

  emptyDescription: {
    fontSize: 12,
    color: COLORS.secondaryText,
    textAlign: "center",
    lineHeight: 19,
    marginTop: 7
  },

  infoCard: {
    flexDirection: "row",
    backgroundColor: "#EAF3FF",
    padding: 15,
    borderRadius: 14,
    marginTop: 15
  },

  infoTextContainer: {
    flex: 1,
    marginLeft: 10
  },

  infoTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text
  },

  infoDescription: {
    fontSize: 11,
    color: COLORS.secondaryText,
    lineHeight: 18,
    marginTop: 5
  }
});
