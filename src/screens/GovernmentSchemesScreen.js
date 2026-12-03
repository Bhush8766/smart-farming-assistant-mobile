
import React, { useState, useCallback } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Linking
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";

import api from "../services/api";
import Header from "../components/Header";
import COLORS from "../constants/colors";

const CATEGORIES = [
  "All",
  "Financial Assistance",
  "Crop Insurance",
  "Farm Mechanization",
  "Irrigation",
  "Horticulture",
  "Seeds and Fertilizers",
  "Other"
];

export default function GovernmentSchemesScreen({ navigation }) {
  const [schemes, setSchemes] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchSchemes = async () => {
    try {
      setError("");

      const response = await api.get("/government-schemes", {
        params: {
          search: search.trim() || undefined,
          category: category === "All" ? undefined : category,
          state: "Maharashtra"
        }
      });

      setSchemes(response.data.data || []);
    } catch (err) {
      console.error(
        "Government schemes error:",
        err.response?.data || err.message
      );

      setError(
        err.response?.data?.message ||
        "Unable to load government schemes. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchSchemes();
    }, [category])
  );

  const handleSearch = () => {
    setLoading(true);
    fetchSchemes();
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchSchemes();
  };

  const openOfficialWebsite = async (url) => {
    if (!url) return;

    try {
      await Linking.openURL(url);
    } catch (err) {
      console.log("Unable to open official website:", err);
    }
  };

  const renderScheme = (scheme) => (
    <View key={scheme._id} style={styles.schemeCard}>
      <View style={styles.cardTop}>
        <View style={styles.schemeIcon}>
          <Ionicons
            name="document-text-outline"
            size={25}
            color={COLORS.primary}
          />
        </View>

        <View style={styles.schemeInfo}>
          <Text style={styles.schemeName}>
            {scheme.schemeName}
          </Text>

          <Text style={styles.schemeLevel}>
            {scheme.level === "Central"
              ? "Central Government"
              : scheme.state || "Maharashtra"}
          </Text>
        </View>
      </View>

      <Text style={styles.description}>
        {scheme.shortDescription}
      </Text>

      <View style={styles.categoryBadge}>
        <Text style={styles.categoryText}>
          {scheme.category}
        </Text>
      </View>

      {scheme.benefits?.length > 0 && (
        <View style={styles.benefitsSection}>
          <Text style={styles.sectionTitle}>Key Benefits</Text>

          {scheme.benefits.slice(0, 3).map((benefit, index) => (
            <View key={index} style={styles.bulletRow}>
              <Ionicons
                name="checkmark-circle"
                size={16}
                color={COLORS.success}
              />
              <Text style={styles.bulletText}>{benefit}</Text>
            </View>
          ))}
        </View>
      )}

      <TouchableOpacity
        style={styles.detailsButton}
        onPress={() =>
          navigation.navigate("GovernmentSchemeDetails", {
            schemeId: scheme._id
          })
        }
      >
        <Text style={styles.detailsButtonText}>View Details</Text>
        <Ionicons
          name="arrow-forward"
          size={17}
          color={COLORS.white}
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.websiteButton}
        onPress={() => openOfficialWebsite(scheme.officialUrl)}
      >
        <Ionicons
          name="open-outline"
          size={17}
          color={COLORS.primary}
        />
        <Text style={styles.websiteButtonText}>
          Official Website
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Government Schemes"
        onBack={() => navigation.goBack()}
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
          placeholder="Search schemes..."
          placeholderTextColor={COLORS.placeholder}
          value={search}
          onChangeText={setSearch}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />

        <TouchableOpacity onPress={handleSearch}>
          <Ionicons
            name="arrow-forward-circle"
            size={25}
            color={COLORS.primary}
          />
        </TouchableOpacity>
      </View>

      {/* Category Filters */}
      <View style={styles.categoryWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContent}
          keyboardShouldPersistTaps="handled"
        >
          {CATEGORIES.map((item) => {
            const isActive = category === item;

            return (
              <TouchableOpacity
                key={item}
                activeOpacity={0.75}
                style={[
                  styles.categoryItem,
                  isActive && styles.activeCategory
                ]}
                onPress={() => {
                  setLoading(true);
                  setCategory(item);
                }}
              >
                <Text
                  numberOfLines={1}
                  style={[
                    styles.categoryItemText,
                    isActive && styles.activeCategoryText
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Loading */}
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator
            size="large"
            color={COLORS.primary}
          />
          <Text style={styles.loadingText}>
            Loading schemes...
          </Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Ionicons
            name="alert-circle-outline"
            size={42}
            color={COLORS.danger}
          />

          <Text style={styles.errorText}>{error}</Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => {
              setLoading(true);
              fetchSchemes();
            }}
          >
            <Text style={styles.retryText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[COLORS.primary]}
            />
          }
        >
          <Text style={styles.resultText}>
            {schemes.length} schemes available
          </Text>

          {schemes.length > 0 ? (
            schemes.map(renderScheme)
          ) : (
            <View style={styles.emptyContainer}>
              <Ionicons
                name="document-text-outline"
                size={48}
                color={COLORS.secondaryText}
              />

              <Text style={styles.emptyTitle}>
                No schemes found
              </Text>

              <Text style={styles.emptyText}>
                Try another search or category.
              </Text>
            </View>
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    marginHorizontal: 16,
    marginTop: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    height: 50
  },

  searchInput: {
    flex: 1,
    minWidth: 0,
    marginHorizontal: 10,
    color: COLORS.text,
    fontSize: 14
  },

  categoryWrapper: {
    height: 55,
    marginTop: 12,
    marginBottom: 4
  },

  categoryContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 5,
    gap: 10
  },

  categoryItem: {
    flexShrink: 0,
    alignSelf: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    minHeight: 39,
    justifyContent: "center",
    alignItems: "center"
  },

  activeCategory: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary
  },

  categoryItemText: {
    flexShrink: 0,
    includeFontPadding: false,
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "600"
  },

  activeCategoryText: {
    color: COLORS.white
  },

  listContent: {
    padding: 16,
    paddingBottom: 30
  },

  resultText: {
    color: COLORS.secondaryText,
    fontSize: 13,
    marginBottom: 12
  },

  schemeCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12
  },

  schemeIcon: {
    width: 48,
    height: 48,
    borderRadius: 13,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12
  },

  schemeInfo: {
    flex: 1,
    minWidth: 0
  },

  schemeName: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text
  },

  schemeLevel: {
    fontSize: 12,
    color: COLORS.secondaryText,
    marginTop: 4
  },

  description: {
    color: COLORS.secondaryText,
    fontSize: 13,
    lineHeight: 20
  },

  categoryBadge: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.background,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 12
  },

  categoryText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: "600"
  },

  benefitsSection: {
    marginTop: 15
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 8
  },

  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 7
  },

  bulletText: {
    flex: 1,
    marginLeft: 8,
    color: COLORS.secondaryText,
    fontSize: 12,
    lineHeight: 18
  },

  detailsButton: {
    marginTop: 15,
    backgroundColor: COLORS.primary,
    padding: 12,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8
  },

  detailsButtonText: {
    color: COLORS.white,
    fontWeight: "600",
    fontSize: 13
  },

  websiteButton: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 8,
    gap: 6
  },

  websiteButtonText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: "600"
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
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
  },

  emptyContainer: {
    alignItems: "center",
    paddingVertical: 55
  },

  emptyTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "700",
    marginTop: 12
  },

  emptyText: {
    color: COLORS.secondaryText,
    fontSize: 13,
    marginTop: 6
  }
});
