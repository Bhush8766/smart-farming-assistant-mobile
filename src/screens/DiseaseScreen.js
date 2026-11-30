
import React, { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator
} from "react-native";

import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

import COLORS from "../constants/colors";
import Header from "../components/Header";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import api from "../services/api";

const translations = {
  en: {
    title: "Crop Disease Detection",
    subtitle: "Identify crop problems using AI",
    protect: "Protect Your Crops",
    info: "Upload a clear photo of an affected leaf or plant. Our AI service will analyze the image.",
    upload: "Upload Crop Image",
    selectImage: "Select Crop Image",
    selectDescription: "Choose a clear photo of the affected plant",
    gallery: "Gallery",
    camera: "Camera",
    cropName: "Crop Name (Optional)",
    cropPlaceholder: "Example: Tomato, Wheat, Onion",
    detect: "Detect Disease",
    analyzing: "Analyzing Crop Image...",
    wait: "Please wait while AI checks your crop.",
    result: "Detection Result",
    identified: "Identified Disease",
    confidence: "Confidence",
    description: "Description",
    treatment: "Recommended Treatment",
    prevention: "Prevention Tips",
    disclaimer: "AI detection is an initial suggestion, not a confirmed diagnosis. Consult a local agricultural expert before applying pesticides or other treatments.",
    permission: "Permission Required",
    galleryPermission: "Please allow gallery access to select a crop image.",
    cameraPermission: "Please allow camera access to take a crop photo.",
    error: "Error",
    selectError: "Unable to select image.",
    cameraError: "Unable to open camera.",
    imageRequired: "Image Required",
    imageRequiredMessage: "Please select or capture a crop image first.",
    failed: "Detection Failed",
    detectionError: "Unable to detect disease. Please try again."
  },

  mr: {
    title: "पीक रोग ओळख",
    subtitle: "AI वापरून पिकांवरील समस्या ओळखा",
    protect: "तुमच्या पिकांचे संरक्षण करा",
    info: "रोगग्रस्त पानाचा किंवा झाडाचा स्पष्ट फोटो अपलोड करा. आमची AI सेवा त्या फोटोचे विश्लेषण करेल.",
    upload: "पिकाचा फोटो अपलोड करा",
    selectImage: "पिकाचा फोटो निवडा",
    selectDescription: "रोगग्रस्त झाडाचा स्पष्ट फोटो निवडा",
    gallery: "गॅलरी",
    camera: "कॅमेरा",
    cropName: "पिकाचे नाव (पर्यायी)",
    cropPlaceholder: "उदा. टोमॅटो, गहू, कांदा",
    detect: "रोग ओळखा",
    analyzing: "पिकाच्या फोटोचे विश्लेषण होत आहे...",
    wait: "AI तुमच्या पिकाची तपासणी करत आहे. कृपया प्रतीक्षा करा.",
    result: "रोग ओळखण्याचा निकाल",
    identified: "ओळखलेला रोग",
    confidence: "विश्वास पातळी",
    description: "वर्णन",
    treatment: "सुचवलेले उपचार",
    prevention: "प्रतिबंधात्मक उपाय",
    disclaimer: "AI द्वारे रोग ओळख हा प्राथमिक अंदाज आहे, निश्चित निदान नाही. कीटकनाशके किंवा इतर उपचार वापरण्यापूर्वी स्थानिक कृषी तज्ज्ञांचा सल्ला घ्या.",
    permission: "परवानगी आवश्यक",
    galleryPermission: "पिकाचा फोटो निवडण्यासाठी कृपया गॅलरीची परवानगी द्या.",
    cameraPermission: "पिकाचा फोटो काढण्यासाठी कृपया कॅमेराची परवानगी द्या.",
    error: "त्रुटी",
    selectError: "फोटो निवडता आला नाही.",
    cameraError: "कॅमेरा सुरू करता आला नाही.",
    imageRequired: "फोटो आवश्यक आहे",
    imageRequiredMessage: "कृपया प्रथम पिकाचा फोटो निवडा किंवा काढा.",
    failed: "रोग ओळखण्यात अयशस्वी",
    detectionError: "रोग ओळखता आला नाही. कृपया पुन्हा प्रयत्न करा."
  },

  hi: {
    title: "फसल रोग की पहचान",
    subtitle: "AI की मदद से फसल की समस्याओं को पहचानें",
    protect: "अपनी फसलों की सुरक्षा करें",
    info: "प्रभावित पत्ती या पौधे की साफ फोटो अपलोड करें। हमारी AI सेवा तस्वीर का विश्लेषण करेगी।",
    upload: "फसल की फोटो अपलोड करें",
    selectImage: "फसल की फोटो चुनें",
    selectDescription: "प्रभावित पौधे की साफ फोटो चुनें",
    gallery: "गैलरी",
    camera: "कैमरा",
    cropName: "फसल का नाम (वैकल्पिक)",
    cropPlaceholder: "उदाहरण: टमाटर, गेहूं, प्याज",
    detect: "रोग की पहचान करें",
    analyzing: "फसल की फोटो का विश्लेषण हो रहा है...",
    wait: "AI आपकी फसल की जांच कर रहा है। कृपया प्रतीक्षा करें।",
    result: "पहचान का परिणाम",
    identified: "पहचाना गया रोग",
    confidence: "विश्वास स्तर",
    description: "विवरण",
    treatment: "अनुशंसित उपचार",
    prevention: "बचाव के उपाय",
    disclaimer: "AI द्वारा रोग की पहचान केवल प्रारंभिक सुझाव है, निश्चित निदान नहीं। कीटनाशक या अन्य उपचार इस्तेमाल करने से पहले स्थानीय कृषि विशेषज्ञ से सलाह लें।",
    permission: "अनुमति आवश्यक",
    galleryPermission: "फसल की फोटो चुनने के लिए कृपया गैलरी की अनुमति दें।",
    cameraPermission: "फसल की फोटो लेने के लिए कृपया कैमरे की अनुमति दें।",
    error: "त्रुटि",
    selectError: "फोटो नहीं चुनी जा सकी।",
    cameraError: "कैमरा नहीं खुल सका।",
    imageRequired: "फोटो आवश्यक है",
    imageRequiredMessage: "कृपया पहले फसल की फोटो चुनें या लें।",
    failed: "रोग की पहचान विफल",
    detectionError: "रोग की पहचान नहीं हो सकी। कृपया पुनः प्रयास करें।"
  }
};

const languageNames = {
  en: "English",
  mr: "Marathi",
  hi: "Hindi"
};

export default function DiseaseScreen({ navigation }) {
  const { i18n } = useTranslation();

  const language = (
    i18n.resolvedLanguage || i18n.language || "en"
  ).split("-")[0];

  const labels = translations[language] || translations.en;

  const [image, setImage] = useState(null);
  const [cropName, setCropName] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const selectImage = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          labels.permission,
          labels.galleryPermission
        );
        return;
      }

      const response = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8
      });

      if (!response.canceled && response.assets?.length > 0) {
        setImage(response.assets[0]);
        setResult(null);
      }
    } catch (error) {
      Alert.alert(labels.error, labels.selectError);
    }
  };

  const takePhoto = async () => {
    try {
      const permission =
        await ImagePicker.requestCameraPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          labels.permission,
          labels.cameraPermission
        );
        return;
      }

      const response = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8
      });

      if (!response.canceled && response.assets?.length > 0) {
        setImage(response.assets[0]);
        setResult(null);
      }
    } catch (error) {
      Alert.alert(labels.error, labels.cameraError);
    }
  };

  const detectDisease = async () => {
    if (!image) {
      Alert.alert(
        labels.imageRequired,
        labels.imageRequiredMessage
      );
      return;
    }

    try {
      setLoading(true);
      setResult(null);

      const formData = new FormData();

      formData.append("image", {
        uri: image.uri,
        name: image.fileName || `crop-${Date.now()}.jpg`,
        type: image.mimeType || "image/jpeg"
      });

      if (cropName.trim()) {
        formData.append("cropName", cropName.trim());
      }

      // Send the selected language to the backend.
      formData.append("language", language);
      formData.append(
        "preferredLanguage",
        languageNames[language] || "English"
      );

      const response = await api.post(
        "/ai/detect-disease",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          },
          timeout: 60000
        }
      );

      const data = response.data.result || response.data;

      setResult(data);

    } catch (error) {
      console.log(
        "Disease Detection Error:",
        error.response?.data || error.message
      );

      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        labels.detectionError;

      Alert.alert(labels.failed, message);

    } finally {
      setLoading(false);
    }
  };

  const getValue = (value) => {
    if (value === null || value === undefined) return "";
    if (typeof value === "object") return JSON.stringify(value);
    return String(value);
  };

  const renderResult = () => {
    if (!result) return null;

    const diseaseName =
      result.diseaseName ||
      result.disease ||
      result.prediction ||
      result.name ||
      labels.result;

    const confidence =
      result.confidence ??
      result.accuracy ??
      result.probability;

    const treatment =
      result.treatment ||
      result.remedy ||
      result.recommendation ||
      result.solution;

    const description =
      result.description ||
      result.details ||
      result.message;

    const prevention =
      result.prevention ||
      result.preventiveMeasures;

    return (
      <View style={styles.resultCard}>
        <View style={styles.resultHeading}>
          <Ionicons
            name="checkmark-circle"
            size={25}
            color={COLORS.success}
          />

          <Text style={styles.resultTitle}>
            {labels.result}
          </Text>
        </View>

        <Text style={styles.resultLabel}>
          {labels.identified}
        </Text>

        <Text style={styles.diseaseName}>
          {getValue(diseaseName)}
        </Text>

        {confidence !== undefined && (
          <View style={styles.confidenceBox}>
            <Text style={styles.confidenceLabel}>
              {labels.confidence}
            </Text>

            <Text style={styles.confidenceValue}>
              {getValue(confidence)}
              {typeof confidence === "number" && confidence <= 1
                ? "%"
                : ""}
            </Text>
          </View>
        )}

        {description ? (
          <View style={styles.resultSection}>
            <Text style={styles.resultSectionTitle}>
              {labels.description}
            </Text>

            <Text style={styles.resultText}>
              {getValue(description)}
            </Text>
          </View>
        ) : null}

        {treatment ? (
          <View style={styles.resultSection}>
            <Text style={styles.resultSectionTitle}>
              {labels.treatment}
            </Text>

            <Text style={styles.resultText}>
              {getValue(treatment)}
            </Text>
          </View>
        ) : null}

        {prevention ? (
          <View style={styles.resultSection}>
            <Text style={styles.resultSectionTitle}>
              {labels.prevention}
            </Text>

            <Text style={styles.resultText}>
              {getValue(prevention)}
            </Text>
          </View>
        ) : null}

        <Text style={styles.disclaimer}>
          {labels.disclaimer}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Header
          title={labels.title}
          subtitle={labels.subtitle}
          onBack={() => navigation.goBack()}
        />

        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Ionicons
              name="leaf"
              size={28}
              color={COLORS.primary}
            />
          </View>

          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>
              {labels.protect}
            </Text>

            <Text style={styles.infoDescription}>
              {labels.info}
            </Text>
          </View>
        </View>

        <View style={styles.uploadCard}>
          <Text style={styles.sectionTitle}>
            {labels.upload}
          </Text>

          {image ? (
            <View style={styles.previewContainer}>
              <Image
                source={{ uri: image.uri }}
                style={styles.previewImage}
                resizeMode="cover"
              />

              <TouchableOpacity
                style={styles.removeImage}
                onPress={() => {
                  setImage(null);
                  setResult(null);
                }}
              >
                <Ionicons
                  name="close"
                  size={20}
                  color={COLORS.white}
                />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.uploadPlaceholder}>
              <Ionicons
                name="cloud-upload-outline"
                size={48}
                color={COLORS.primary}
              />

              <Text style={styles.uploadTitle}>
                {labels.selectImage}
              </Text>

              <Text style={styles.uploadSubtitle}>
                {labels.selectDescription}
              </Text>
            </View>
          )}

          <View style={styles.imageButtons}>
            <TouchableOpacity
              style={styles.imageButton}
              onPress={selectImage}
              activeOpacity={0.7}
            >
              <Ionicons
                name="images-outline"
                size={20}
                color={COLORS.primary}
              />

              <Text style={styles.imageButtonText}>
                {labels.gallery}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.imageButton}
              onPress={takePhoto}
              activeOpacity={0.7}
            >
              <Ionicons
                name="camera-outline"
                size={20}
                color={COLORS.primary}
              />

              <Text style={styles.imageButtonText}>
                {labels.camera}
              </Text>
            </TouchableOpacity>
          </View>

          <CustomInput
            label={labels.cropName}
            value={cropName}
            onChangeText={setCropName}
            placeholder={labels.cropPlaceholder}
            autoCapitalize="words"
          />

          <CustomButton
            title={labels.detect}
            onPress={detectDisease}
            loading={loading}
            disabled={!image || loading}
          />
        </View>

        {loading && (
          <View style={styles.loadingCard}>
            <ActivityIndicator
              size="large"
              color={COLORS.primary}
            />

            <Text style={styles.loadingTitle}>
              {labels.analyzing}
            </Text>

            <Text style={styles.loadingSubtitle}>
              {labels.wait}
            </Text>
          </View>
        )}

        {renderResult()}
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

  infoCard: {
    backgroundColor: COLORS.primaryLight,
    padding: 16,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18
  },

  infoIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center"
  },

  infoContent: {
    flex: 1,
    marginLeft: 13
  },

  infoTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: COLORS.primaryDark,
    marginBottom: 5
  },

  infoDescription: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.secondaryText
  },

  uploadCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 16
  },

  uploadPlaceholder: {
    height: 190,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: COLORS.primary,
    borderRadius: 15,
    backgroundColor: COLORS.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    padding: 15
  },

  uploadTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 12
  },

  uploadSubtitle: {
    fontSize: 12,
    color: COLORS.secondaryText,
    marginTop: 5,
    textAlign: "center"
  },

  previewContainer: {
    position: "relative",
    marginBottom: 15
  },

  previewImage: {
    width: "100%",
    height: 220,
    borderRadius: 15
  },

  removeImage: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: COLORS.danger,
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center"
  },

  imageButtons: {
    flexDirection: "row",
    gap: 12,
    marginVertical: 16
  },

  imageButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 13,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 12,
    gap: 8
  },

  imageButtonText: {
    color: COLORS.primaryDark,
    fontSize: 13,
    fontWeight: "700"
  },

  loadingCard: {
    backgroundColor: COLORS.white,
    padding: 25,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 18
  },

  loadingTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "700",
    marginTop: 13
  },

  loadingSubtitle: {
    color: COLORS.secondaryText,
    fontSize: 12,
    marginTop: 6
  },

  resultCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 18,
    marginTop: 18,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  resultHeading: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18
  },

  resultTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
    marginLeft: 9
  },

  resultLabel: {
    fontSize: 12,
    color: COLORS.secondaryText
  },

  diseaseName: {
    fontSize: 21,
    fontWeight: "800",
    color: COLORS.primaryDark,
    marginTop: 5
  },

  confidenceBox: {
    backgroundColor: COLORS.primaryLight,
    padding: 13,
    borderRadius: 12,
    marginTop: 15,
    flexDirection: "row",
    justifyContent: "space-between"
  },

  confidenceLabel: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "600"
  },

  confidenceValue: {
    color: COLORS.primaryDark,
    fontWeight: "800",
    fontSize: 14
  },

  resultSection: {
    marginTop: 18
  },

  resultSectionTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 7
  },

  resultText: {
    fontSize: 13,
    lineHeight: 21,
    color: COLORS.secondaryText
  },

  disclaimer: {
    fontSize: 11,
    lineHeight: 17,
    color: COLORS.warning,
    marginTop: 20
  }
});
