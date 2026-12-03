
import React, { useCallback, useEffect, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

import COLORS from "../constants/colors";
import Header from "../components/Header";
import CustomButton from "../components/CustomButton";
import api from "../services/api";

const translations = {
  en: {
    title: "Crop Details",
    subtitle: "View and manage your crop information",
    cropName: "Crop Name",
    cropType: "Crop Type",
    area: "Farm Area",
    plantingDate: "Planting Date",
    harvestDate: "Expected Harvest Date",
    soilType: "Soil Type",
    irrigationMethod: "Irrigation Method",
    status: "Crop Status",
    edit: "Edit Crop",
    save: "Save Changes",
    cancel: "Cancel",
    delete: "Delete Crop",
    loading: "Loading crop details...",
    saving: "Saving changes...",
    deleting: "Deleting crop...",
    error: "Error",
    success: "Success",
    loadError: "Unable to load crop details.",
    retry: "Retry",
    updateSuccess: "Crop details updated successfully.",
    updateError: "Unable to update crop details.",
    deleteConfirm: "Are you sure you want to delete this crop?",
    deleteSuccess: "Crop deleted successfully.",
    deleteError: "Unable to delete this crop.",
    required: "Please enter the crop name.",
    notFound: "Crop information not found.",
    growing: "Growing",
    harvested: "Harvested",
    planned: "Planned",
    enterValue: "Enter",
    information: "Crop Information"
  },

  mr: {
    title: "पिकाची माहिती",
    subtitle: "तुमच्या पिकाची माहिती पहा आणि व्यवस्थापित करा",
    cropName: "पिकाचे नाव",
    cropType: "पिकाचा प्रकार",
    area: "शेतीचे क्षेत्र",
    plantingDate: "लागवडीची तारीख",
    harvestDate: "अपेक्षित कापणीची तारीख",
    soilType: "मातीचा प्रकार",
    irrigationMethod: "सिंचन पद्धत",
    status: "पिकाची स्थिती",
    edit: "पीक संपादित करा",
    save: "बदल जतन करा",
    cancel: "रद्द करा",
    delete: "पीक हटवा",
    loading: "पिकाची माहिती लोड होत आहे...",
    saving: "बदल जतन होत आहेत...",
    deleting: "पीक हटवले जात आहे...",
    error: "त्रुटी",
    success: "यशस्वी",
    loadError: "पिकाची माहिती लोड करता आली नाही.",
    retry: "पुन्हा प्रयत्न करा",
    updateSuccess: "पिकाची माहिती यशस्वीरित्या अपडेट झाली.",
    updateError: "पिकाची माहिती अपडेट करता आली नाही.",
    deleteConfirm: "तुम्हाला हे पीक हटवायचे आहे का?",
    deleteSuccess: "पीक यशस्वीरित्या हटवले.",
    deleteError: "पीक हटवता आले नाही.",
    required: "कृपया पिकाचे नाव टाका.",
    notFound: "पिकाची माहिती सापडली नाही.",
    growing: "वाढत आहे",
    harvested: "कापणी झाली",
    planned: "नियोजित",
    enterValue: "टाका",
    information: "पिकाची माहिती"
  },

  hi: {
    title: "फसल का विवरण",
    subtitle: "अपनी फसल की जानकारी देखें और प्रबंधित करें",
    cropName: "फसल का नाम",
    cropType: "फसल का प्रकार",
    area: "खेत का क्षेत्रफल",
    plantingDate: "बुवाई की तारीख",
    harvestDate: "अनुमानित कटाई की तारीख",
    soilType: "मिट्टी का प्रकार",
    irrigationMethod: "सिंचाई का तरीका",
    status: "फसल की स्थिति",
    edit: "फसल संपादित करें",
    save: "बदलाव सहेजें",
    cancel: "रद्द करें",
    delete: "फसल हटाएं",
    loading: "फसल का विवरण लोड हो रहा है...",
    saving: "बदलाव सहेजे जा रहे हैं...",
    deleting: "फसल हटाई जा रही है...",
    error: "त्रुटि",
    success: "सफलता",
    loadError: "फसल का विवरण लोड नहीं हो सका।",
    retry: "पुनः प्रयास करें",
    updateSuccess: "फसल का विवरण सफलतापूर्वक अपडेट हुआ।",
    updateError: "फसल का विवरण अपडेट नहीं हो सका।",
    deleteConfirm: "क्या आप इस फसल को हटाना चाहते हैं?",
    deleteSuccess: "फसल सफलतापूर्वक हटा दी गई।",
    deleteError: "फसल हटाई नहीं जा सकी।",
    required: "कृपया फसल का नाम दर्ज करें।",
    notFound: "फसल की जानकारी नहीं मिली।",
    growing: "बढ़ रही है",
    harvested: "कटाई हो गई",
    planned: "नियोजित",
    enterValue: "दर्ज करें",
    information: "फसल की जानकारी"
  }
};

const fields = [
  { key: "cropName", label: "cropName", icon: "leaf-outline" },
  { key: "cropType", label: "cropType", icon: "grid-outline" },
  { key: "area", label: "area", icon: "resize-outline" },
  { key: "plantingDate", label: "plantingDate", icon: "calendar-outline" },
  { key: "expectedHarvestDate", label: "harvestDate", icon: "calendar" },
  { key: "soilType", label: "soilType", icon: "earth-outline" },
  {
    key: "irrigationMethod",
    label: "irrigationMethod",
    icon: "water-outline"
  },
  { key: "status", label: "status", icon: "checkmark-circle-outline" }
];

const formatDate = (value) => {
  if (!value) return "";

  if (typeof value === "string") {
    return value.includes("T") ? value.split("T")[0] : value;
  }

  return String(value);
};

const getCropValues = (crop) => ({
  cropName: crop?.cropName || crop?.name || "",
  cropType: crop?.cropType || crop?.category || "",
  area: crop?.area !== undefined && crop?.area !== null
    ? String(crop.area)
    : "",
  plantingDate: formatDate(crop?.plantingDate),
  expectedHarvestDate: formatDate(
    crop?.expectedHarvestDate || crop?.harvestDate
  ),
  soilType: crop?.soilType || "",
  irrigationMethod: crop?.irrigationMethod || "",
  status: crop?.status || "Growing"
});

const extractCrop = (response) => {
  const data = response?.data;

  return (
    data?.crop ||
    data?.data?.crop ||
    data?.data ||
    data
  );
};

export default function CropDetailsScreen({ navigation, route }) {
  const { i18n } = useTranslation();

  const language = (
    i18n.resolvedLanguage ||
    i18n.language ||
    "en"
  ).split("-")[0];

  const labels = translations[language] || translations.en;

  const initialCrop = route?.params?.crop || null;

  const cropId =
    route?.params?.cropId ||
    route?.params?.id ||
    initialCrop?._id ||
    initialCrop?.id ||
    null;

  const [crop, setCrop] = useState(initialCrop);
  const [formData, setFormData] = useState(
    getCropValues(initialCrop)
  );

  const [loading, setLoading] = useState(Boolean(cropId));
  const [loadFailed, setLoadFailed] = useState(false);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fetchCropDetails = useCallback(async () => {
    if (!cropId) {
      if (initialCrop) {
        setCrop(initialCrop);
        setFormData(getCropValues(initialCrop));
        setLoadFailed(false);
      } else {
        setLoadFailed(true);
      }

      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setLoadFailed(false);

      // Backend route: GET /api/crops/:id
      const response = await api.get(`/crops/${cropId}`, {
        timeout: 15000
      });

      const cropData = extractCrop(response);

      if (!cropData || typeof cropData !== "object" || !cropData._id && !cropData.id) {
        // Some APIs may omit the ID in the response.
        if (!cropData || typeof cropData !== "object" || !cropData.cropName) {
          throw new Error("Invalid crop response");
        }
      }

      setCrop(cropData);
      setFormData(getCropValues(cropData));
    } catch (error) {
      console.log(
        "Fetch crop details error:",
        error.response?.data || error.message
      );

      // Keep the crop passed by the previous screen if available.
      if (initialCrop) {
        setCrop(initialCrop);
        setFormData(getCropValues(initialCrop));
      } else {
        setCrop(null);
        setLoadFailed(true);
      }
    } finally {
      setLoading(false);
    }
  }, [cropId, initialCrop]);

  useEffect(() => {
    fetchCropDetails();
  }, [fetchCropDetails]);

  const handleChange = (key, value) => {
    setFormData((previous) => ({
      ...previous,
      [key]: value
    }));
  };

  const handleEdit = () => {
    setFormData(getCropValues(crop));
    setEditing(true);
  };

  const handleCancel = () => {
    setFormData(getCropValues(crop));
    setEditing(false);
  };

  const handleSave = async () => {
    if (!formData.cropName.trim()) {
      Alert.alert(labels.error, labels.required);
      return;
    }

    if (!cropId) {
      Alert.alert(labels.error, labels.notFound);
      return;
    }

    try {
      setSaving(true);

      const payload = {
        cropName: formData.cropName.trim(),
        cropType: formData.cropType.trim(),
        area: formData.area,
        plantingDate: formData.plantingDate,
        expectedHarvestDate: formData.expectedHarvestDate,
        soilType: formData.soilType.trim(),
        irrigationMethod: formData.irrigationMethod.trim(),
        status: formData.status
      };

      const response = await api.put(
        `/crops/${cropId}`,
        payload
      );

      const updatedCrop = extractCrop(response);

      const finalCrop = {
        ...crop,
        ...payload,
        ...(updatedCrop && typeof updatedCrop === "object"
          ? updatedCrop
          : {})
      };

      setCrop(finalCrop);
      setFormData(getCropValues(finalCrop));
      setEditing(false);

      Alert.alert(labels.success, labels.updateSuccess);
    } catch (error) {
      console.log(
        "Update crop error:",
        error.response?.data || error.message
      );

      Alert.alert(
        labels.error,
        error.response?.data?.message || labels.updateError
      );
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    try {
      setDeleting(true);

      await api.delete(`/crops/${cropId}`);

      Alert.alert(
        labels.success,
        labels.deleteSuccess,
        [
          {
            text: "OK",
            onPress: () => navigation.goBack()
          }
        ]
      );
    } catch (error) {
      console.log(
        "Delete crop error:",
        error.response?.data || error.message
      );

      Alert.alert(
        labels.error,
        error.response?.data?.message || labels.deleteError
      );
    } finally {
      setDeleting(false);
    }
  };

  const handleDelete = () => {
    if (!cropId) {
      Alert.alert(labels.error, labels.notFound);
      return;
    }

    Alert.alert(
      labels.delete,
      labels.deleteConfirm,
      [
        {
          text: labels.cancel,
          style: "cancel"
        },
        {
          text: labels.delete,
          style: "destructive",
          onPress: confirmDelete
        }
      ]
    );
  };

  const renderField = (field) => {
    const value = formData[field.key];

    return (
      <View style={styles.fieldContainer} key={field.key}>
        <View style={styles.fieldLabelRow}>
          <Ionicons
            name={field.icon}
            size={18}
            color={COLORS.primary}
          />

          <Text style={styles.fieldLabel}>
            {labels[field.label]}
          </Text>
        </View>

        {editing ? (
          <TextInput
            style={styles.input}
            value={String(value ?? "")}
            onChangeText={(text) =>
              handleChange(field.key, text)
            }
            placeholder={`${labels.enterValue} ${labels[
              field.label
            ].toLowerCase()}`}
            placeholderTextColor={COLORS.placeholder}
            keyboardType={
              field.key === "area" ? "decimal-pad" : "default"
            }
            autoCapitalize="sentences"
          />
        ) : (
          <Text style={styles.fieldValue}>
            {value ? String(value) : "-"}
          </Text>
        )}
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
        />

        <Text style={styles.loadingText}>
          {labels.loading}
        </Text>
      </View>
    );
  }

  if (loadFailed || !crop) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons
          name="alert-circle-outline"
          size={48}
          color={COLORS.secondaryText}
        />

        <Text style={styles.loadingText}>
          {loadFailed ? labels.loadError : labels.notFound}
        </Text>

        <View style={styles.retryButton}>
          <CustomButton
            title={labels.retry}
            onPress={fetchCropDetails}
          />
        </View>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelButtonText}>
            {labels.cancel}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Header
          title={labels.title}
          subtitle={labels.subtitle}
        />

        <View style={styles.cropHeaderCard}>
          <View style={styles.cropIcon}>
            <Ionicons
              name="leaf"
              size={35}
              color={COLORS.primary}
            />
          </View>

          <View style={styles.cropHeaderInfo}>
            <Text style={styles.cropName}>
              {formData.cropName || labels.cropName}
            </Text>

            <Text style={styles.cropType}>
              {formData.cropType || "-"}
            </Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Ionicons
            name="information-circle-outline"
            size={21}
            color={COLORS.primary}
          />

          <Text style={styles.sectionTitle}>
            {labels.information}
          </Text>
        </View>

        <View style={styles.detailsCard}>
          {fields.map(renderField)}
        </View>

        <View style={styles.buttonContainer}>
          {editing ? (
            <>
              <CustomButton
                title={saving ? labels.saving : labels.save}
                onPress={handleSave}
                disabled={saving}
              />

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={handleCancel}
                disabled={saving}
              >
                <Text style={styles.cancelButtonText}>
                  {labels.cancel}
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <CustomButton
                title={labels.edit}
                onPress={handleEdit}
              />

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={handleDelete}
                disabled={deleting}
              >
                {deleting ? (
                  <ActivityIndicator color={COLORS.white} />
                ) : (
                  <>
                    <Ionicons
                      name="trash-outline"
                      size={19}
                      color={COLORS.white}
                    />

                    <Text style={styles.deleteButtonText}>
                      {labels.delete}
                    </Text>
                  </>
                )}
              </TouchableOpacity>
            </>
          )}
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
    paddingBottom: 40
  },

  centerContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 25
  },

  loadingText: {
    fontSize: 14,
    color: COLORS.secondaryText,
    marginTop: 15,
    textAlign: "center",
    marginBottom: 20
  },

  cropHeaderCard: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 16,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25
  },

  cropIcon: {
    width: 65,
    height: 65,
    borderRadius: 18,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center"
  },

  cropHeaderInfo: {
    flex: 1,
    marginLeft: 15
  },

  cropName: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.primaryDark
  },

  cropType: {
    fontSize: 13,
    color: COLORS.secondaryText,
    marginTop: 5
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 13
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.text,
    marginLeft: 8
  },

  detailsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 17,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  fieldContainer: {
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border
  },

  fieldLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8
  },

  fieldLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.secondaryText,
    marginLeft: 8
  },

  fieldValue: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.text,
    marginLeft: 26
  },

  input: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 14,
    color: COLORS.text
  },

  buttonContainer: {
    marginTop: 25,
    gap: 12
  },

  retryButton: {
    width: "100%",
    marginTop: 5
  },

  backButton: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
    width: "100%",
    marginTop: 10
  },

  cancelButton: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 14,
    alignItems: "center"
  },

  cancelButtonText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "700"
  },

  deleteButton: {
    backgroundColor: "#D9534F",
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9
  },

  deleteButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "700"
  }
});
