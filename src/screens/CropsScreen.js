
import React, { useCallback, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Alert
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useTranslation } from "react-i18next";

import COLORS from "../constants/colors";
import Header from "../components/Header";
import CropCard from "../components/CropCard";
import CustomButton from "../components/CustomButton";
import api from "../services/api";

const cropTranslations = {
  en: {
    title: "My Crops",
    subtitle: "Manage all your farm crops",
    search: "Search crops...",
    totalCrops: "Total Crops",
    cropList: "Your Crop List",
    addCrop: "Add Crop",
    noCropsFound: "No Crops Found",
    noCropsAdded: "No Crops Added",
    tryAnother: "Try searching with another crop name.",
    emptyDescription:
      "You haven't added any crops yet. Add your first crop to start managing your farm.",
    addFirst: "Add Your First Crop",
    error: "Error",
    loadError:
      "Unable to load crops. Please check your internet connection.",
    cropDetails: "Crop Details",
    status: "Status"
  },

  mr: {
    title: "माझी पिके",
    subtitle: "तुमच्या शेतीतील सर्व पिकांचे व्यवस्थापन करा",
    search: "पिके शोधा...",
    totalCrops: "एकूण पिके",
    cropList: "तुमच्या पिकांची यादी",
    addCrop: "पीक जोडा",
    noCropsFound: "पीक सापडले नाही",
    noCropsAdded: "अद्याप पीक जोडलेले नाही",
    tryAnother: "दुसऱ्या पिकाच्या नावाने शोधण्याचा प्रयत्न करा.",
    emptyDescription:
      "तुम्ही अद्याप कोणतेही पीक जोडलेले नाही. शेतीचे व्यवस्थापन सुरू करण्यासाठी पहिले पीक जोडा.",
    addFirst: "पहिले पीक जोडा",
    error: "त्रुटी",
    loadError:
      "पिकांची माहिती लोड करता आली नाही. कृपया इंटरनेट कनेक्शन तपासा.",
    cropDetails: "पिकाची माहिती",
    status: "स्थिती"
  },

  hi: {
    title: "मेरी फसलें",
    subtitle: "अपने खेत की सभी फसलों का प्रबंधन करें",
    search: "फसलें खोजें...",
    totalCrops: "कुल फसलें",
    cropList: "आपकी फसलों की सूची",
    addCrop: "फसल जोड़ें",
    noCropsFound: "कोई फसल नहीं मिली",
    noCropsAdded: "अभी तक कोई फसल नहीं जोड़ी गई",
    tryAnother: "किसी दूसरे फसल के नाम से खोजने का प्रयास करें।",
    emptyDescription:
      "आपने अभी तक कोई फसल नहीं जोड़ी है। खेती का प्रबंधन शुरू करने के लिए अपनी पहली फसल जोड़ें।",
    addFirst: "अपनी पहली फसल जोड़ें",
    error: "त्रुटि",
    loadError:
      "फसलें लोड नहीं हो सकीं। कृपया अपना इंटरनेट कनेक्शन जांचें।",
    cropDetails: "फसल का विवरण",
    status: "स्थिति"
  }
};

export default function CropsScreen({ navigation }) {
  const { i18n } = useTranslation();

  const language = (
    i18n.resolvedLanguage ||
    i18n.language ||
    "en"
  ).split("-")[0];

  const labels = cropTranslations[language] || cropTranslations.en;

  const [crops, setCrops] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchCrops = async () => {
    try {
      const response = await api.get("/crops");

      const cropData = response.data.crops || response.data;

      setCrops(Array.isArray(cropData) ? cropData : []);
    } catch (error) {
      console.log("Fetch crops error:", error.message);

      Alert.alert(
        labels.error,
        labels.loadError
      );
    }
  };

  useFocusEffect(
    useCallback(() => {
      const loadData = async () => {
        setLoading(true);
        await fetchCrops();
        setLoading(false);
      };

      loadData();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchCrops();
    setRefreshing(false);
  };

  const filteredCrops = crops.filter((crop) => {
    const name = crop.cropName || crop.name || "";
    const type = crop.cropType || crop.category || "";

    return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      type.toLowerCase().includes(search.toLowerCase())
    );
  });

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIcon}>
        <Ionicons
          name="leaf-outline"
          size={45}
          color={COLORS.primary}
        />
      </View>

      <Text style={styles.emptyTitle}>
        {search ? labels.noCropsFound : labels.noCropsAdded}
      </Text>

      <Text style={styles.emptyDescription}>
        {search
          ? labels.tryAnother
          : labels.emptyDescription}
      </Text>

      {!search && (
        <CustomButton
          title={labels.addFirst}
          onPress={() => navigation.navigate("AddCrop")}
        />
      )}
    </View>
  );

  const openCropDetails = (crop) => {
    navigation.navigate("CropDetails", {
      crop: crop,
      cropId: crop._id || crop.id
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView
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
          title={labels.title}
          subtitle={labels.subtitle}
        />

        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={21}
            color={COLORS.secondaryText}
          />

          <TextInput
            style={styles.searchInput}
            placeholder={labels.search}
            placeholderTextColor={COLORS.placeholder}
            value={search}
            onChangeText={setSearch}
          />

          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <Ionicons
                name="close-circle"
                size={20}
                color={COLORS.secondaryText}
              />
            </TouchableOpacity>
          )}
        </View>

        {/* Crop Summary */}
        <View style={styles.summaryCard}>
          <View>
            <Text style={styles.summaryLabel}>
              {labels.totalCrops}
            </Text>

            <Text style={styles.summaryNumber}>
              {crops.length}
            </Text>
          </View>

          <View style={styles.summaryIcon}>
            <Ionicons
              name="leaf"
              size={30}
              color={COLORS.primary}
            />
          </View>
        </View>

        {/* Crop List Header */}
        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>
            {labels.cropList}
          </Text>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate("AddCrop")}
          >
            <Ionicons
              name="add"
              size={20}
              color={COLORS.white}
            />

            <Text style={styles.addButtonText}>
              {labels.addCrop}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Crop List */}
        {loading ? (
          <ActivityIndicator
            size="large"
            color={COLORS.primary}
            style={styles.loader}
          />
        ) : filteredCrops.length > 0 ? (
          filteredCrops.map((crop) => (
            <CropCard
              key={crop._id || crop.id}
              crop={crop}
              onPress={() => openCropDetails(crop)}
            />
          ))
        ) : (
          renderEmptyState()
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
    padding: 20,
    paddingBottom: 35
  },

  searchContainer: {
    height: 50,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    marginBottom: 18
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    marginLeft: 10
  },

  summaryCard: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 16,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25
  },

  summaryLabel: {
    fontSize: 13,
    color: COLORS.primaryDark
  },

  summaryNumber: {
    fontSize: 30,
    fontWeight: "800",
    color: COLORS.primaryDark,
    marginTop: 5
  },

  summaryIcon: {
    width: 55,
    height: 55,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center"
  },

  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
    flexShrink: 1,
    marginRight: 8
  },

  addButton: {
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10
  },

  addButtonText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "700"
  },

  loader: {
    marginTop: 40
  },

  emptyContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 25,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 10
  },

  emptyIcon: {
    width: 75,
    height: 75,
    borderRadius: 25,
    backgroundColor: COLORS.primaryLight,
    justifyContent: "center",
    alignItems: "center"
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 15,
    textAlign: "center"
  },

  emptyDescription: {
    fontSize: 12,
    lineHeight: 19,
    color: COLORS.secondaryText,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 12
  }
});
