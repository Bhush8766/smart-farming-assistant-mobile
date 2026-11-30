
import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

import COLORS from "../constants/colors";
import Header from "../components/Header";
import CustomButton from "../components/CustomButton";
import LanguageSelector from "../components/LanguageSelector";

import { useAuth } from "../context/AuthContext";

const profileTranslations = {
  en: {
    subtitle: "Manage your farmer account",
    farmer: "Farmer",
    accountActive: "Account Active",
    personalInformation: "Personal Information",
    location: "City",
    notProvided: "Not provided",
    accountSettings: "Account Settings",
    editProfile: "Edit Profile",
    saveChanges: "Save Changes",
    cancel: "Cancel",
    fullName: "Full Name",
    email: "Email Address",
    mobile: "Mobile Number",
    city: "City",
    enterName: "Enter your full name",
    enterEmail: "Enter your email",
    enterMobile: "Enter 10-digit mobile number",
    enterCity: "Enter your city",
    aboutApplication: "About Application",
    aboutMessage: "Your smart companion for better farming.",
    logoutTitle: "Logout",
    logoutMessage: "Are you sure you want to logout from your account?",
    logout: "Logout",
    error: "Error",
    logoutError: "Unable to logout. Please try again.",
    version: "Version",
    user: "User",
    success: "Success",
    updateSuccess: "Your profile has been updated successfully.",
    updateError: "Unable to update profile. Please try again.",
    invalidName: "Please enter a valid name (2-50 characters).",
    invalidEmail: "Please enter a valid email address.",
    invalidMobile: "Please enter a valid 10-digit mobile number.",
    saving: "Saving...",
    cancelEdit: "Are you sure you want to discard your changes?",
    discardTitle: "Discard Changes",
    discard: "Discard"
  },

  mr: {
    subtitle: "तुमचे शेतकरी खाते व्यवस्थापित करा",
    farmer: "शेतकरी",
    accountActive: "खाते सक्रिय आहे",
    personalInformation: "वैयक्तिक माहिती",
    location: "शहर",
    notProvided: "माहिती उपलब्ध नाही",
    accountSettings: "खाते सेटिंग्ज",
    editProfile: "प्रोफाइल संपादित करा",
    saveChanges: "बदल जतन करा",
    cancel: "रद्द करा",
    fullName: "पूर्ण नाव",
    email: "ईमेल पत्ता",
    mobile: "मोबाईल नंबर",
    city: "शहर",
    enterName: "तुमचे पूर्ण नाव टाका",
    enterEmail: "तुमचा ईमेल टाका",
    enterMobile: "10 अंकी मोबाईल नंबर टाका",
    enterCity: "तुमचे शहर टाका",
    aboutApplication: "ॲपबद्दल माहिती",
    aboutMessage: "चांगल्या शेतीसाठी तुमचा स्मार्ट साथीदार.",
    logoutTitle: "लॉगआउट",
    logoutMessage: "तुम्हाला तुमच्या खात्यातून लॉगआउट करायचे आहे का?",
    logout: "लॉगआउट",
    error: "त्रुटी",
    logoutError: "लॉगआउट करता आले नाही. कृपया पुन्हा प्रयत्न करा.",
    version: "आवृत्ती",
    user: "वापरकर्ता",
    success: "यशस्वी",
    updateSuccess: "तुमचे प्रोफाइल यशस्वीरित्या अपडेट झाले.",
    updateError: "प्रोफाइल अपडेट करता आले नाही. पुन्हा प्रयत्न करा.",
    invalidName: "कृपया योग्य नाव टाका (2-50 अक्षरे).",
    invalidEmail: "कृपया योग्य ईमेल पत्ता टाका.",
    invalidMobile: "कृपया योग्य 10 अंकी मोबाईल नंबर टाका.",
    saving: "जतन होत आहे...",
    cancelEdit: "तुम्हाला केलेले बदल रद्द करायचे आहेत का?",
    discardTitle: "बदल रद्द करा",
    discard: "रद्द करा"
  },

  hi: {
    subtitle: "अपना किसान खाता प्रबंधित करें",
    farmer: "किसान",
    accountActive: "खाता सक्रिय है",
    personalInformation: "व्यक्तिगत जानकारी",
    location: "शहर",
    notProvided: "जानकारी उपलब्ध नहीं है",
    accountSettings: "खाता सेटिंग्स",
    editProfile: "प्रोफ़ाइल संपादित करें",
    saveChanges: "बदलाव सहेजें",
    cancel: "रद्द करें",
    fullName: "पूरा नाम",
    email: "ईमेल पता",
    mobile: "मोबाइल नंबर",
    city: "शहर",
    enterName: "अपना पूरा नाम दर्ज करें",
    enterEmail: "अपना ईमेल दर्ज करें",
    enterMobile: "10 अंकों का मोबाइल नंबर दर्ज करें",
    enterCity: "अपना शहर दर्ज करें",
    aboutApplication: "ऐप के बारे में",
    aboutMessage: "बेहतर खेती के लिए आपका स्मार्ट साथी।",
    logoutTitle: "लॉगआउट",
    logoutMessage: "क्या आप अपने खाते से लॉगआउट करना चाहते हैं?",
    logout: "लॉगआउट",
    error: "त्रुटि",
    logoutError: "लॉगआउट नहीं हो सका। कृपया पुनः प्रयास करें।",
    version: "संस्करण",
    user: "उपयोगकर्ता",
    success: "सफलता",
    updateSuccess: "आपकी प्रोफ़ाइल सफलतापूर्वक अपडेट हो गई है।",
    updateError: "प्रोफ़ाइल अपडेट नहीं हो सकी। कृपया पुनः प्रयास करें।",
    invalidName: "कृपया सही नाम दर्ज करें (2-50 अक्षर)।",
    invalidEmail: "कृपया सही ईमेल पता दर्ज करें।",
    invalidMobile: "कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।",
    saving: "सहेजा जा रहा है...",
    cancelEdit: "क्या आप अपने बदलाव रद्द करना चाहते हैं?",
    discardTitle: "बदलाव रद्द करें",
    discard: "रद्द करें"
  }
};

export default function ProfileScreen({ navigation }) {
  const { user, signOut, updateProfile } = useAuth();
  const { t, i18n } = useTranslation();

  const language = i18n.resolvedLanguage?.split("-")[0]
    || i18n.language?.split("-")[0]
    || "en";

  const tr = profileTranslations[language] || profileTranslations.en;

  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    city: ""
  });

  // Load current profile details into form
  useEffect(() => {
    setForm({
      name: user?.name || "",
      email: user?.email || "",
      mobile: user?.mobile || user?.phone || "",
      city: user?.city || user?.location || ""
    });
  }, [user]);

  // Update individual form fields
  const handleChange = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value
    }));
  };

  // Open edit profile form
  const openEditProfile = () => {
    setForm({
      name: user?.name || "",
      email: user?.email || "",
      mobile: user?.mobile || user?.phone || "",
      city: user?.city || user?.location || ""
    });

    setIsEditing(true);
  };

  // Cancel profile editing
  const cancelEditing = () => {
    Alert.alert(
      tr.discardTitle,
      tr.cancelEdit,
      [
        {
          text: tr.cancel,
          style: "cancel"
        },
        {
          text: tr.discard,
          style: "destructive",
          onPress: () => {
            setIsEditing(false);
          }
        }
      ]
    );
  };

  // Save updated profile
  const handleSaveProfile = async () => {
    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    const mobile = form.mobile.trim();
    const city = form.city.trim();

    if (name.length < 2 || name.length > 50) {
      Alert.alert(tr.error, tr.invalidName);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      Alert.alert(tr.error, tr.invalidEmail);
      return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
      Alert.alert(tr.error, tr.invalidMobile);
      return;
    }

    try {
      setSaving(true);

      await updateProfile({
        name,
        email,
        mobile,
        city
      });

      setIsEditing(false);

      Alert.alert(
        tr.success,
        tr.updateSuccess
      );

    } catch (error) {
      const message =
        error.response?.data?.message || tr.updateError;

      Alert.alert(tr.error, message);

    } finally {
      setSaving(false);
    }
  };

  // Logout
  const handleLogout = () => {
    Alert.alert(
      tr.logoutTitle,
      tr.logoutMessage,
      [
        {
          text: tr.cancel,
          style: "cancel"
        },
        {
          text: tr.logout,
          style: "destructive",
          onPress: async () => {
            try {
              await signOut();
            } catch (error) {
              Alert.alert(tr.error, tr.logoutError);
            }
          }
        }
      ]
    );
  };

  // Generate avatar initials
  const getInitials = () => {
    const name = user?.name || tr.farmer;

    return name
      .trim()
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
  };

  // Profile information row
  const ProfileItem = ({ icon, label, value }) => (
    <View style={styles.profileItem}>
      <View style={styles.itemIcon}>
        <Ionicons
          name={icon}
          size={20}
          color={COLORS.primary}
        />
      </View>

      <View style={styles.itemContent}>
        <Text style={styles.itemLabel}>{label}</Text>

        <Text style={styles.itemValue}>
          {value || tr.notProvided}
        </Text>
      </View>
    </View>
  );

  // Reusable edit input
  const EditField = ({
    icon,
    label,
    value,
    placeholder,
    onChangeText,
    keyboardType = "default",
    maxLength
  }) => (
    <View style={styles.fieldContainer}>
      <Text style={styles.fieldLabel}>{label}</Text>

      <View style={styles.inputWrapper}>
        <Ionicons
          name={icon}
          size={19}
          color={COLORS.secondaryText}
        />

        <TextInput
          style={styles.input}
          value={value}
          placeholder={placeholder}
          placeholderTextColor={COLORS.secondaryText}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          autoCapitalize={keyboardType === "email-address" ? "none" : "words"}
          maxLength={maxLength}
          editable={!saving}
        />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Header
          title={t("profile")}
          subtitle={tr.subtitle}
          onBack={() => navigation.goBack()}
        />

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {getInitials()}
            </Text>
          </View>

          <Text style={styles.userName}>
            {user?.name || tr.farmer}
          </Text>

          <Text style={styles.userRole}>
            {t("appName")} {tr.user}
          </Text>

          <View style={styles.accountBadge}>
            <Ionicons
              name="checkmark-circle"
              size={15}
              color={COLORS.success}
            />

            <Text style={styles.accountBadgeText}>
              {tr.accountActive}
            </Text>
          </View>
        </View>

        {/* Edit Profile Form */}
        {isEditing ? (
          <View style={styles.editCard}>
            <View style={styles.editHeader}>
              <View>
                <Text style={styles.sectionTitle}>
                  {tr.editProfile}
                </Text>

                <Text style={styles.editSubtitle}>
                  {tr.personalInformation}
                </Text>
              </View>

              <Ionicons
                name="person-circle-outline"
                size={30}
                color={COLORS.primary}
              />
            </View>

            <EditField
              icon="person-outline"
              label={tr.fullName}
              value={form.name}
              placeholder={tr.enterName}
              onChangeText={(value) =>
                handleChange("name", value)
              }
              maxLength={50}
            />

            <EditField
              icon="mail-outline"
              label={tr.email}
              value={form.email}
              placeholder={tr.enterEmail}
              onChangeText={(value) =>
                handleChange("email", value)
              }
              keyboardType="email-address"
            />

            <EditField
              icon="call-outline"
              label={tr.mobile}
              value={form.mobile}
              placeholder={tr.enterMobile}
              onChangeText={(value) =>
                handleChange("mobile", value)
              }
              keyboardType="phone-pad"
              maxLength={10}
            />

            <EditField
              icon="location-outline"
              label={tr.city}
              value={form.city}
              placeholder={tr.enterCity}
              onChangeText={(value) =>
                handleChange("city", value)
              }
              maxLength={60}
            />

            <TouchableOpacity
              style={[
                styles.saveButton,
                saving && styles.disabledButton
              ]}
              onPress={handleSaveProfile}
              disabled={saving}
            >
              {saving ? (
                <ActivityIndicator color={COLORS.white} />
              ) : (
                <>
                  <Ionicons
                    name="save-outline"
                    size={19}
                    color={COLORS.white}
                  />

                  <Text style={styles.saveButtonText}>
                    {tr.saveChanges}
                  </Text>
                </>
              )}
            </TouchableOpacity>

            {saving && (
              <Text style={styles.savingText}>
                {tr.saving}
              </Text>
            )}

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={cancelEditing}
              disabled={saving}
            >
              <Text style={styles.cancelButtonText}>
                {tr.cancel}
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* Personal Information */}
            <Text style={styles.sectionTitle}>
              {tr.personalInformation}
            </Text>

            <View style={styles.detailsCard}>
              <ProfileItem
                icon="person-outline"
                label={tr.fullName}
                value={user?.name}
              />

              <View style={styles.divider} />

              <ProfileItem
                icon="mail-outline"
                label={tr.email}
                value={user?.email}
              />

              <View style={styles.divider} />

              <ProfileItem
                icon="call-outline"
                label={tr.mobile}
                value={user?.mobile || user?.phone}
              />

              <View style={styles.divider} />

              <ProfileItem
                icon="location-outline"
                label={tr.location}
                value={user?.city || user?.location}
              />
            </View>

            {/* Account Settings */}
            <Text style={styles.sectionTitle}>
              {tr.accountSettings}
            </Text>

            <View style={styles.settingsCard}>
              <TouchableOpacity
                style={styles.settingItem}
                onPress={openEditProfile}
              >
                <View style={styles.settingLeft}>
                  <Ionicons
                    name="create-outline"
                    size={21}
                    color={COLORS.primary}
                  />

                  <Text style={styles.settingText}>
                    {tr.editProfile}
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={19}
                  color={COLORS.secondaryText}
                />
              </TouchableOpacity>

              <View style={styles.divider} />

              <View style={styles.settingItem}>
                <View style={styles.settingLeft}>
                  <Ionicons
                    name="language-outline"
                    size={21}
                    color={COLORS.primary}
                  />

                  <Text style={styles.settingText}>
                    {t("language")}
                  </Text>
                </View>

                <Ionicons
                  name="checkmark-circle"
                  size={19}
                  color={COLORS.success}
                />
              </View>

              <View style={styles.divider} />

              <TouchableOpacity
                style={styles.settingItem}
                onPress={() =>
                  Alert.alert(
                    "Smart Farming Assistant",
                    `${tr.version} 1.0.0\n${tr.aboutMessage}`
                  )
                }
              >
                <View style={styles.settingLeft}>
                  <Ionicons
                    name="information-circle-outline"
                    size={21}
                    color={COLORS.primary}
                  />

                  <Text style={styles.settingText}>
                    {tr.aboutApplication}
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={19}
                  color={COLORS.secondaryText}
                />
              </TouchableOpacity>
            </View>

            {/* Language Selector */}
            <LanguageSelector />

            {/* Logout */}
            <CustomButton
              title={t("logout")}
              onPress={handleLogout}
              backgroundColor={COLORS.danger}
            />

            <Text style={styles.versionText}>
              {t("appName")} • {tr.version} 1.0.0
            </Text>
          </>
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

  profileCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 25,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 22
  },

  avatar: {
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: COLORS.primaryLight,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: COLORS.primary
  },

  avatarText: {
    fontSize: 29,
    fontWeight: "800",
    color: COLORS.primaryDark
  },

  userName: {
    fontSize: 21,
    fontWeight: "800",
    color: COLORS.text,
    marginTop: 14
  },

  userRole: {
    color: COLORS.secondaryText,
    fontSize: 13,
    marginTop: 5
  },

  accountBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 13
  },

  accountBadgeText: {
    color: COLORS.primaryDark,
    fontSize: 11,
    fontWeight: "700",
    marginLeft: 5
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 12,
    marginTop: 3
  },

  detailsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 15,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  profileItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15
  },

  itemIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.primaryLight,
    alignItems: "center",
    justifyContent: "center"
  },

  itemContent: {
    flex: 1,
    marginLeft: 13
  },

  itemLabel: {
    fontSize: 11,
    color: COLORS.secondaryText
  },

  itemValue: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: "600",
    marginTop: 4
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border
  },

  settingsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 17
  },

  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },

  settingText: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: "600"
  },

  // Edit Profile Styles
  editCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 17,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  editHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18
  },

  editSubtitle: {
    color: COLORS.secondaryText,
    fontSize: 12,
    marginTop: -5
  },

  fieldContainer: {
    marginBottom: 15
  },

  fieldLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 8
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 11,
    paddingHorizontal: 13,
    backgroundColor: COLORS.background,
    minHeight: 50
  },

  input: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 10,
    color: COLORS.text,
    fontSize: 14
  },

  saveButton: {
    backgroundColor: COLORS.primary,
    minHeight: 50,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginTop: 8
  },

  saveButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "700"
  },

  disabledButton: {
    opacity: 0.6
  },

  savingText: {
    color: COLORS.secondaryText,
    textAlign: "center",
    fontSize: 12,
    marginTop: 8
  },

  cancelButton: {
    alignItems: "center",
    paddingVertical: 14,
    marginTop: 4
  },

  cancelButtonText: {
    color: COLORS.danger,
    fontWeight: "700",
    fontSize: 14
  },

  versionText: {
    textAlign: "center",
    fontSize: 11,
    color: COLORS.secondaryText,
    marginTop: 20
  }
});
