
import React, { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

import COLORS from "../constants/colors";
import Header from "../components/Header";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import api from "../services/api";

const cropTypes = [
  { value: "Food Grain", en: "Food Grain", mr: "अन्नधान्य", hi: "खाद्यान्न" },
  { value: "Vegetable", en: "Vegetable", mr: "भाजीपाला", hi: "सब्जी" },
  { value: "Fruit", en: "Fruit", mr: "फळे", hi: "फल" },
  { value: "Cash Crop", en: "Cash Crop", mr: "नगदी पीक", hi: "नकदी फसल" },
  { value: "Pulses", en: "Pulses", mr: "कडधान्य", hi: "दालें" },
  { value: "Other", en: "Other", mr: "इतर", hi: "अन्य" }
];

const soilTypes = [
  { value: "Black Soil", en: "Black Soil", mr: "काळी माती", hi: "काली मिट्टी" },
  { value: "Red Soil", en: "Red Soil", mr: "लाल माती", hi: "लाल मिट्टी" },
  { value: "Alluvial Soil", en: "Alluvial Soil", mr: "गाळाची माती", hi: "जलोढ़ मिट्टी" },
  { value: "Sandy Soil", en: "Sandy Soil", mr: "वाळूची माती", hi: "रेतीली मिट्टी" },
  { value: "Clay Soil", en: "Clay Soil", mr: "चिकणमाती", hi: "चिकनी मिट्टी" },
  { value: "Other", en: "Other", mr: "इतर", hi: "अन्य" }
];

const irrigationTypes = [
  { value: "Drip Irrigation", en: "Drip Irrigation", mr: "ठिबक सिंचन", hi: "ड्रिप सिंचाई" },
  { value: "Sprinkler", en: "Sprinkler", mr: "तुषार सिंचन", hi: "स्प्रिंकलर" },
  { value: "Flood Irrigation", en: "Flood Irrigation", mr: "पाट पद्धतीचे सिंचन", hi: "बाढ़ सिंचाई" },
  { value: "Rainfed", en: "Rainfed", mr: "पावसावर आधारित", hi: "वर्षा आधारित" },
  { value: "Other", en: "Other", mr: "इतर", hi: "अन्य" }
];

const translations = {
  en: {
    title: "Add New Crop",
    subtitle: "Enter your crop information",
    cropInformation: "Crop Information",
    cropName: "Crop Name",
    cropNamePlaceholder: "Example: Wheat, Onion, Tomato",
    cropCategory: "Crop Category",
    landArea: "Land Area (Acres)",
    landAreaPlaceholder: "Enter land area",
    plantingDate: "Planting Date (YYYY-MM-DD)",
    datePlaceholder: "2026-11-30",
    farmConditions: "Farm Conditions",
    soilType: "Soil Type",
    irrigationMethod: "Irrigation Method",
    saveCrop: "Save Crop",
    tip: "Enter accurate crop and farm details to receive more relevant AI farming recommendations.",
    missingTitle: "Missing Information",
    missingMessage: "Please enter crop name, land area, and planting date.",
    invalidArea: "Invalid Area",
    invalidAreaMessage: "Please enter a valid land area.",
    invalidDate: "Invalid Date",
    invalidDateMessage: "Please enter the date in YYYY-MM-DD format.",
    success: "Success",
    successMessage: "Your crop has been added successfully.",
    error: "Error",
    errorMessage: "Unable to add crop. Please try again.",
    ok: "OK"
  },

  mr: {
    title: "नवीन पीक जोडा",
    subtitle: "तुमच्या पिकाची माहिती भरा",
    cropInformation: "पिकाची माहिती",
    cropName: "पिकाचे नाव",
    cropNamePlaceholder: "उदा. गहू, कांदा, टोमॅटो",
    cropCategory: "पिकाचा प्रकार",
    landArea: "जमिनीचे क्षेत्रफळ (एकर)",
    landAreaPlaceholder: "जमिनीचे क्षेत्रफळ भरा",
    plantingDate: "लागवडीची तारीख (YYYY-MM-DD)",
    datePlaceholder: "2026-11-30",
    farmConditions: "शेतीची परिस्थिती",
    soilType: "मातीचा प्रकार",
    irrigationMethod: "सिंचन पद्धत",
    saveCrop: "पीक जतन करा",
    tip: "अधिक योग्य AI शेतीविषयक शिफारसी मिळवण्यासाठी पिकाची आणि शेतीची अचूक माहिती भरा.",
    missingTitle: "अपूर्ण माहिती",
    missingMessage: "कृपया पिकाचे नाव, जमिनीचे क्षेत्रफळ आणि लागवडीची तारीख भरा.",
    invalidArea: "अवैध क्षेत्रफळ",
    invalidAreaMessage: "कृपया जमिनीचे योग्य क्षेत्रफळ भरा.",
    invalidDate: "अवैध तारीख",
    invalidDateMessage: "कृपया तारीख YYYY-MM-DD या स्वरूपात भरा.",
    success: "यशस्वी",
    successMessage: "तुमचे पीक यशस्वीरित्या जोडले गेले.",
    error: "त्रुटी",
    errorMessage: "पीक जोडता आले नाही. कृपया पुन्हा प्रयत्न करा.",
    ok: "ठीक आहे"
  },

  hi: {
    title: "नई फसल जोड़ें",
    subtitle: "अपनी फसल की जानकारी दर्ज करें",
    cropInformation: "फसल की जानकारी",
    cropName: "फसल का नाम",
    cropNamePlaceholder: "उदाहरण: गेहूं, प्याज, टमाटर",
    cropCategory: "फसल की श्रेणी",
    landArea: "भूमि का क्षेत्रफल (एकड़)",
    landAreaPlaceholder: "भूमि का क्षेत्रफल दर्ज करें",
    plantingDate: "बुवाई की तारीख (YYYY-MM-DD)",
    datePlaceholder: "2026-11-30",
    farmConditions: "खेत की स्थिति",
    soilType: "मिट्टी का प्रकार",
    irrigationMethod: "सिंचाई का तरीका",
    saveCrop: "फसल सहेजें",
    tip: "बेहतर AI खेती संबंधी सुझाव पाने के लिए फसल और खेत की सही जानकारी दर्ज करें।",
    missingTitle: "जानकारी अधूरी है",
    missingMessage: "कृपया फसल का नाम, भूमि का क्षेत्रफल और बुवाई की तारीख दर्ज करें।",
    invalidArea: "अमान्य क्षेत्रफल",
    invalidAreaMessage: "कृपया भूमि का सही क्षेत्रफल दर्ज करें।",
    invalidDate: "अमान्य तारीख",
    invalidDateMessage: "कृपया तारीख YYYY-MM-DD प्रारूप में दर्ज करें।",
    success: "सफलता",
    successMessage: "आपकी फसल सफलतापूर्वक जोड़ दी गई है।",
    error: "त्रुटि",
    errorMessage: "फसल नहीं जोड़ी जा सकी। कृपया पुनः प्रयास करें।",
    ok: "ठीक है"
  }
};

export default function AddCropScreen({ navigation }) {
  const { i18n } = useTranslation();

  const language = (i18n.resolvedLanguage || i18n.language || "en")
    .split("-")[0];

  const labels = translations[language] || translations.en;

  const [cropName, setCropName] = useState("");
  const [cropType, setCropType] = useState("Food Grain");
  const [area, setArea] = useState("");
  const [plantingDate, setPlantingDate] = useState("");
  const [soilType, setSoilType] = useState("Black Soil");
  const [irrigationMethod, setIrrigationMethod] = useState("Drip Irrigation");
  const [loading, setLoading] = useState(false);

  const getOptionLabel = (option) => {
    return option[language] || option.en;
  };

  const handleAddCrop = async () => {
    if (
      !cropName.trim() ||
      !area.trim() ||
      !plantingDate.trim()
    ) {
      Alert.alert(
        labels.missingTitle,
        labels.missingMessage
      );
      return;
    }

    if (Number(area) <= 0 || Number.isNaN(Number(area))) {
      Alert.alert(
        labels.invalidArea,
        labels.invalidAreaMessage
      );
      return;
    }

    // Expected date format: YYYY-MM-DD
    if (!/^\d{4}-\d{2}-\d{2}$/.test(plantingDate)) {
      Alert.alert(
        labels.invalidDate,
        labels.invalidDateMessage
      );
      return;
    }

    try {
      setLoading(true);

      const cropData = {
        cropName: cropName.trim(),
        cropType,
        area: Number(area),
        plantingDate,
        soilType,
        irrigationMethod,
        status: "Growing"
      };

      await api.post("/crops", cropData);

      Alert.alert(
        labels.success,
        labels.successMessage,
        [
          {
            text: labels.ok,
            onPress: () => navigation.goBack()
          }
        ]
      );
    } catch (error) {
      console.log("Add crop error:", error.message);

      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        labels.errorMessage;

      Alert.alert(labels.error, message);
    } finally {
      setLoading(false);
    }
  };

  const SelectionGroup = ({ title, options, selected, onSelect }) => (
    <View style={styles.selectionContainer}>
      <Text style={styles.label}>{title}</Text>

      <View style={styles.optionsContainer}>
        {options.map((option) => {
          const active = selected === option.value;

          return (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.option,
                active && styles.selectedOption
              ]}
              onPress={() => onSelect(option.value)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.optionText,
                  active && styles.selectedOptionText
                ]}
              >
                {getOptionLabel(option)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Header
          title={labels.title}
          subtitle={labels.subtitle}
          onBack={() => navigation.goBack()}
        />

        <View style={styles.formCard}>
          <View style={styles.sectionHeading}>
            <Ionicons
              name="leaf"
              size={21}
              color={COLORS.primary}
            />

            <Text style={styles.sectionTitle}>
              {labels.cropInformation}
            </Text>
          </View>

          <CustomInput
            label={labels.cropName}
            value={cropName}
            onChangeText={setCropName}
            placeholder={labels.cropNamePlaceholder}
            autoCapitalize="words"
          />

          <SelectionGroup
            title={labels.cropCategory}
            options={cropTypes}
            selected={cropType}
            onSelect={setCropType}
          />

          <CustomInput
            label={labels.landArea}
            value={area}
            onChangeText={setArea}
            placeholder={labels.landAreaPlaceholder}
            keyboardType="decimal-pad"
          />

          <CustomInput
            label={labels.plantingDate}
            value={plantingDate}
            onChangeText={setPlantingDate}
            placeholder={labels.datePlaceholder}
            keyboardType="numbers-and-punctuation"
            maxLength={10}
          />

          <View style={styles.divider} />

          <View style={styles.sectionHeading}>
            <Ionicons
              name="earth"
              size={21}
              color={COLORS.primary}
            />

            <Text style={styles.sectionTitle}>
              {labels.farmConditions}
            </Text>
          </View>

          <SelectionGroup
            title={labels.soilType}
            options={soilTypes}
            selected={soilType}
            onSelect={setSoilType}
          />

          <SelectionGroup
            title={labels.irrigationMethod}
            options={irrigationTypes}
            selected={irrigationMethod}
            onSelect={setIrrigationMethod}
          />

          <CustomButton
            title={labels.saveCrop}
            onPress={handleAddCrop}
            loading={loading}
          />
        </View>

        <View style={styles.tipCard}>
          <Ionicons
            name="information-circle"
            size={22}
            color="#1976D2"
          />

          <Text style={styles.tipText}>
            {labels.tip}
          </Text>
        </View>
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

  formCard: {
    backgroundColor: COLORS.white,
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: COLORS.text,
    marginLeft: 9
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: 10
  },

  selectionContainer: {
    marginBottom: 18
  },

  optionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8
  },

  option: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: COLORS.background
  },

  selectedOption: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary
  },

  optionText: {
    fontSize: 12,
    color: COLORS.secondaryText
  },

  selectedOptionText: {
    color: COLORS.primaryDark,
    fontWeight: "700"
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 22
  },

  tipCard: {
    backgroundColor: "#EAF3FF",
    borderRadius: 14,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    marginTop: 17
  },

  tipText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.secondaryText,
    marginLeft: 10
  }
});
