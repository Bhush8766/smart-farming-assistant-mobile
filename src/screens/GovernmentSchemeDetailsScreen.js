
import React, { useState, useEffect } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Linking
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import api from "../services/api";
import Header from "../components/Header";
import COLORS from "../constants/colors";

export default function GovernmentSchemeDetailsScreen({
  route,
  navigation
}) {
  const { schemeId } = route.params;

  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSchemeDetails();
  }, [schemeId]);

  const fetchSchemeDetails = async () => {
    try {
      setError("");

      const response = await api.get(
        `/government-schemes/${schemeId}`
      );

      setScheme(response.data.data);
    } catch (err) {
      console.error(
        "Scheme details error:",
        err.response?.data || err.message
      );

      setError(
        err.response?.data?.message ||
        "Unable to load scheme details."
      );
    } finally {
      setLoading(false);
    }
  };

  const openWebsite = async () => {
    if (!scheme?.officialUrl) return;

    try {
      await Linking.openURL(scheme.officialUrl);
    } catch (err) {
      console.log("Unable to open website:", err);
    }
  };

  const renderListSection = (title, items, icon) => {
    if (!items || items.length === 0) return null;

    return (
      <View style={styles.section}>
        <View style={styles.sectionHeading}>
          <Ionicons
            name={icon}
            size={21}
            color={COLORS.primary}
          />
          <Text style={styles.sectionTitle}>{title}</Text>
        </View>

        {items.map((item, index) => (
          <View key={index} style={styles.listItem}>
            <Ionicons
              name="checkmark-circle-outline"
              size={17}
              color={COLORS.success}
            />
            <Text style={styles.listText}>{item}</Text>
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header
        title="Scheme Details"
        showBack
        onBack={() => navigation.goBack()}
      />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>
            Loading scheme details...
          </Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Ionicons
            name="alert-circle-outline"
            size={45}
            color={COLORS.danger}
          />
          <Text style={styles.errorText}>{error}</Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => {
              setLoading(true);
              fetchSchemeDetails();
            }}
          >
            <Text style={styles.retryText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      ) : scheme ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <View style={styles.heroCard}>
            <View style={styles.heroIcon}>
              <Ionicons
                name="document-text"
                size={32}
                color={COLORS.primary}
              />
            </View>

            <Text style={styles.schemeName}>
              {scheme.schemeName}
            </Text>

            <Text style={styles.schemeLevel}>
              {scheme.level === "Central"
                ? "Central Government Scheme"
                : `${scheme.state || "Maharashtra"} Scheme`}
            </Text>

            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>
                {scheme.category}
              </Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              About This Scheme
            </Text>

            <Text style={styles.description}>
              {scheme.description ||
                scheme.shortDescription ||
                "No description available."}
            </Text>
          </View>

          {renderListSection(
            "Key Benefits",
            scheme.benefits,
            "gift-outline"
          )}

          {renderListSection(
            "Eligibility Criteria",
            scheme.eligibility,
            "people-outline"
          )}

          {renderListSection(
            "Required Documents",
            scheme.requiredDocuments,
            "folder-outline"
          )}

          {renderListSection(
            "How to Apply",
            scheme.applicationSteps,
            "list-outline"
          )}

          {scheme.department ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                Responsible Department
              </Text>

              <Text style={styles.description}>
                {scheme.department}
              </Text>
            </View>
          ) : null}

          {scheme.helpline ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                Helpline
              </Text>

              <Text style={styles.description}>
                {scheme.helpline}
              </Text>
            </View>
          ) : null}

          <TouchableOpacity
            style={styles.applyButton}
            onPress={openWebsite}
          >
            <Ionicons
              name="open-outline"
              size={19}
              color={COLORS.white}
            />

            <Text style={styles.applyButtonText}>
              Visit Official Website
            </Text>
          </TouchableOpacity>

          <Text style={styles.disclaimer}>
            Scheme information may change. Verify eligibility,
            benefits and application requirements on the official
            government website before applying.
          </Text>
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  content: {
    padding: 16,
    paddingBottom: 35
  },
  heroCard: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border
  },
  heroIcon: {
    width: 65,
    height: 65,
    borderRadius: 18,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 13
  },
  schemeName: {
    fontSize: 19,
    fontWeight: "700",
    color: COLORS.text,
    textAlign: "center",
    lineHeight: 27
  },
  schemeLevel: {
    fontSize: 12,
    color: COLORS.secondaryText,
    marginTop: 7
  },
  categoryBadge: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 12
  },
  categoryText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: "600"
  },
  section: {
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 14,
    marginTop: 14,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginBottom: 12
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 10
  },
  description: {
    color: COLORS.secondaryText,
    fontSize: 13,
    lineHeight: 21
  },
  listItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
    gap: 9
  },
  listText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.secondaryText,
    lineHeight: 20
  },
  applyButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 15,
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9
  },
  applyButtonText: {
    color: COLORS.white,
    fontWeight: "700",
    fontSize: 14
  },
  disclaimer: {
    color: COLORS.secondaryText,
    fontSize: 11,
    lineHeight: 17,
    textAlign: "center",
    marginTop: 15
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 25
  },
  loadingText: {
    color: COLORS.secondaryText,
    marginTop: 10
  },
  errorText: {
    color: COLORS.danger,
    textAlign: "center",
    marginTop: 12
  },
  retryButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 9,
    marginTop: 15
  },
  retryText: {
    color: COLORS.white,
    fontWeight: "600"
  }
});
