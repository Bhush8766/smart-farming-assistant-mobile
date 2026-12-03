
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback
} from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { useNavigation } from "@react-navigation/native";

import COLORS from "../constants/colors";
import Header from "../components/Header";
import api from "../services/api";

const translations = {
  en: {
    title: "Mandi Market",
    subtitle: "Check agricultural market prices",
    nearby: "Nearby Markets",
    nearbySubtitle: "Find agricultural markets near your location",
    search: "Search crop, market or district...",
    all: "All",
    vegetables: "Vegetables",
    grains: "Grains",
    other: "Other",
    available: "Available Market Prices",
    results: "market results",
    min: "Min Price",
    max: "Max Price",
    modal: "Modal Price",
    noData: "No market prices found",
    noDataSub: "Try another search or refresh",
    loading: "Loading market prices...",
    error: "Unable to load market prices",
    retry: "Try Again",
    notice: "Official mandi price information",
    note: "Prices are sourced from AGMARKNET through data.gov.in. These are reported daily market prices, not instant live trading prices.",
    unknown: "Not specified",
    records: "Total records",
    source: "Source",
    quintal: "Quintal"
  },

  mr: {
    title: "बाजारभाव",
    subtitle: "शेतीमालाचे बाजारभाव तपासा",
    nearby: "जवळील बाजार समित्या",
    nearbySubtitle: "तुमच्या ठिकाणाजवळील कृषी बाजार शोधा",
    search: "पीक, बाजार किंवा जिल्हा शोधा...",
    all: "सर्व",
    vegetables: "भाजीपाला",
    grains: "धान्य",
    other: "इतर",
    available: "उपलब्ध बाजारभाव",
    results: "बाजार नोंदी",
    min: "किमान भाव",
    max: "कमाल भाव",
    modal: "मोडल भाव",
    noData: "बाजारभाव सापडले नाहीत",
    noDataSub: "दुसरे पीक शोधा किंवा रिफ्रेश करा",
    loading: "बाजारभाव लोड होत आहेत...",
    error: "बाजारभाव लोड करता आले नाहीत",
    retry: "पुन्हा प्रयत्न करा",
    notice: "अधिकृत मंडई बाजारभाव माहिती",
    note: "हे भाव AGMARKNET आणि data.gov.in मधून मिळतात. हे दररोज नोंदवलेले बाजारभाव आहेत.",
    unknown: "माहिती उपलब्ध नाही",
    records: "एकूण नोंदी",
    source: "स्रोत",
    quintal: "क्विंटल"
  },

  hi: {
    title: "मंडी भाव",
    subtitle: "कृषि बाजार के भाव देखें",
    nearby: "नजदीकी मंडियां",
    nearbySubtitle: "अपने स्थान के पास कृषि बाजार खोजें",
    search: "फसल, बाजार या जिला खोजें...",
    all: "सभी",
    vegetables: "सब्जियां",
    grains: "अनाज",
    other: "अन्य",
    available: "उपलब्ध मंडी भाव",
    results: "बाजार परिणाम",
    min: "न्यूनतम भाव",
    max: "अधिकतम भाव",
    modal: "मोडल भाव",
    noData: "कोई मंडी भाव नहीं मिला",
    noDataSub: "दूसरी फसल खोजें या फिर से कोशिश करें",
    loading: "मंडी भाव लोड हो रहे हैं...",
    error: "मंडी भाव लोड नहीं हो सके",
    retry: "फिर कोशिश करें",
    notice: "मंडी बाजार भाव की जानकारी",
    note: "ये भाव AGMARKNET और data.gov.in से प्राप्त होते हैं। ये दैनिक बाजार भाव हैं।",
    unknown: "उल्लेख नहीं है",
    records: "कुल रिकॉर्ड",
    source: "स्रोत",
    quintal: "क्विंटल"
  }
};

const cropTranslations = {
  Onion: { mr: "कांदा", hi: "प्याज" },
  Tomato: { mr: "टोमॅटो", hi: "टमाटर" },
  Potato: { mr: "बटाटा", hi: "आलू" },
  Soybean: { mr: "सोयाबीन", hi: "सोयाबीन" },
  Soyabean: { mr: "सोयाबीन", hi: "सोयाबीन" },
  Wheat: { mr: "गहू", hi: "गेहूं" },
  Cotton: { mr: "कापूस", hi: "कपास" },
  Maize: { mr: "मका", hi: "मक्का" },
  Rice: { mr: "तांदूळ", hi: "चावल" },
  Beans: { mr: "शेंगा", hi: "सेम" },
  Cabbage: { mr: "कोबी", hi: "पत्ता गोभी" },
  Cauliflower: { mr: "फुलकोबी", hi: "फूलगोभी" },
  Carrot: { mr: "गाजर", hi: "गाजर" },
  Garlic: { mr: "लसूण", hi: "लहसुन" },
  Drumstick: { mr: "शेवगा", hi: "सहजन" },
  Brinjal: { mr: "वांगी", hi: "बैंगन" },
  "Green Chilli": { mr: "हिरवी मिरची", hi: "हरी मिर्च" },
  Guava: { mr: "पेरू", hi: "अमरूद" },
  "Chikoos(Sapota)": { mr: "चिकू", hi: "चीकू" },
  "Bhindi(Ladies Finger)": { mr: "भेंडी", hi: "भिंडी" },
  "Bitter gourd": { mr: "कारले", hi: "करेला" },
  "Bottle gourd": { mr: "दुधी भोपळा", hi: "लौकी" },
  "Cucumbar(Kheera)": { mr: "काकडी", hi: "खीरा" },
  "Ginger(Green)": { mr: "आले", hi: "अदरक" },
  "Amla(Nelli Kai)": { mr: "आवळा", hi: "आंवला" }
};

const vegetableCrops = [
  "onion", "tomato", "potato", "beans", "cabbage",
  "cauliflower", "carrot", "garlic", "drumstick",
  "brinjal", "green chilli", "bhindi(ladies finger)",
  "bitter gourd", "bottle gourd", "cucumbar(kheera)",
  "ginger(green)", "chilly capsicum"
];

const grainCrops = [
  "wheat", "soybean", "soyabean", "maize", "rice",
  "jowar", "bajra", "gram", "tur", "moong", "urad"
];

const normalizeCrop = (crop) =>
  String(crop || "").trim().toLowerCase();

export default function MarketScreen() {
  const navigation = useNavigation();
  const { i18n } = useTranslation();

  const language = (
    i18n.resolvedLanguage ||
    i18n.language ||
    "en"
  ).split("-")[0];

  const t = translations[language] || translations.en;

  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const [marketData, setMarketData] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [lastFetched, setLastFetched] = useState(null);

  const formatPrice = (price) => {
    if (
      price === undefined ||
      price === null ||
      price === "" ||
      !Number.isFinite(Number(price))
    ) {
      return "—";
    }

    return "₹" + Number(price).toLocaleString("en-IN");
  };

  const getCropName = (item) => {
    const crop = item.crop || item.commodity || "";

    if (language === "mr") {
      return cropTranslations[crop]?.mr || crop;
    }

    if (language === "hi") {
      return cropTranslations[crop]?.hi || crop;
    }

    return crop;
  };

  const formatDate = (date) => {
    if (!date) return t.unknown;

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return t.unknown;
    }

    return parsedDate.toLocaleDateString(
      language === "mr" ? "mr-IN" :
      language === "hi" ? "hi-IN" : "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }
    );
  };

  const fetchMarketPrices = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      setError("");

      const response = await api.get("/market", {
        params: {
          limit: 100,
          page: 1
        }
      });

      const prices = Array.isArray(response.data?.data)
        ? response.data.data
        : [];

      setMarketData(
        prices.map((item) => ({
          ...item,
          id: item._id || item.id
        }))
      );

      setTotalRecords(response.data?.total ?? prices.length);
      setLastFetched(new Date());

    } catch (err) {
      console.error(
        "Market API Error:",
        err.response?.data || err.message
      );

      setError(
        err.response?.data?.message ||
        "Unable to connect to market API"
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchMarketPrices();
  }, [fetchMarketPrices]);

  const handleRefresh = () => {
    fetchMarketPrices(true);
  };

  const filteredData = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return marketData.filter((item) => {
      const crop = String(item.crop || item.commodity || "");
      const normalizedCrop = normalizeCrop(crop);
      const cropName = getCropName(item);

      const matchesSearch =
        crop.toLowerCase().includes(searchText) ||
        cropName.toLowerCase().includes(searchText) ||
        String(item.market || "").toLowerCase().includes(searchText) ||
        String(item.district || "").toLowerCase().includes(searchText) ||
        String(item.state || "").toLowerCase().includes(searchText);

      let matchesFilter = true;

      if (selectedFilter === "Vegetables") {
        matchesFilter = vegetableCrops.includes(normalizedCrop);
      } else if (selectedFilter === "Grains") {
        matchesFilter = grainCrops.includes(normalizedCrop);
      } else if (selectedFilter === "Other") {
        matchesFilter =
          !vegetableCrops.includes(normalizedCrop) &&
          !grainCrops.includes(normalizedCrop);
      }

      return matchesSearch && matchesFilter;
    });
  }, [marketData, search, selectedFilter, language]);

  const filters = [
    { label: t.all, value: "All" },
    { label: t.vegetables, value: "Vegetables" },
    { label: t.grains, value: "Grains" },
    { label: t.other, value: "Other" }
  ];

  return (
    <View style={styles.container}>
      <Header title={t.title} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[COLORS.primary]}
          />
        }
      >
        <View style={styles.heading}>
          <Text style={styles.headingSubtitle}>
            {t.subtitle}
          </Text>
        </View>

        {/* Separate Nearby Markets page button */}
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.nearbyButton}
          onPress={() => navigation.navigate("MarketPrices")}
        >
          <View style={styles.nearbyButtonIcon}>
            <Ionicons
              name="location"
              size={23}
              color={COLORS.primary}
            />
          </View>

          <View style={styles.nearbyButtonInfo}>
            <Text style={styles.nearbyButtonTitle}>
              {t.nearby}
            </Text>

            <Text style={styles.nearbyButtonSubtitle}>
              {t.nearbySubtitle}
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={22}
            color={COLORS.primary}
          />
        </TouchableOpacity>

        {/* Mandi information */}
        <View style={styles.notice}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color="#B7791F"
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.noticeTitle}>
              {t.notice}
            </Text>

            <Text style={styles.noticeText}>
              {t.note}
            </Text>
          </View>
        </View>

        {lastFetched && (
          <View style={styles.syncInfo}>
            <Ionicons
              name="cloud-done-outline"
              size={17}
              color={COLORS.success}
            />

            <Text style={styles.syncText}>
              {t.records}: {totalRecords}
            </Text>

            <View style={{ flex: 1 }} />

            <Text style={styles.syncDate}>
              {lastFetched.toLocaleTimeString(
                language === "mr" ? "mr-IN" :
                language === "hi" ? "hi-IN" : "en-IN",
                {
                  hour: "2-digit",
                  minute: "2-digit"
                }
              )}
            </Text>
          </View>
        )}

        {/* Mandi search */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={21}
            color={COLORS.secondaryText}
          />

          <TextInput
            style={styles.searchInput}
            placeholder={t.search}
            placeholderTextColor={COLORS.secondaryText}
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

        {/* Crop filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContent}
        >
          {filters.map((filter) => {
            const active = selectedFilter === filter.value;

            return (
              <TouchableOpacity
                key={filter.value}
                style={[
                  styles.filterButton,
                  active && styles.activeFilter
                ]}
                onPress={() => setSelectedFilter(filter.value)}
              >
                <Text
                  style={[
                    styles.filterText,
                    active && styles.activeFilterText
                  ]}
                >
                  {filter.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Mandi prices */}
        <View style={styles.resultHeading}>
          <Text style={styles.resultTitle}>
            {t.available}
          </Text>

          <Text style={styles.resultCount}>
            {filteredData.length} {t.results}
          </Text>
        </View>

        {loading ? (
          <View style={styles.statusContainer}>
            <ActivityIndicator
              size="large"
              color={COLORS.primary}
            />

            <Text style={styles.statusText}>
              {t.loading}
            </Text>
          </View>
        ) : error ? (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="cloud-offline-outline"
              size={48}
              color={COLORS.danger}
            />

            <Text style={styles.emptyTitle}>
              {t.error}
            </Text>

            <Text style={styles.emptySubtitle}>
              {error}
            </Text>

            <TouchableOpacity
              style={styles.retryButton}
              onPress={() => fetchMarketPrices()}
            >
              <Ionicons
                name="refresh"
                size={17}
                color={COLORS.white}
              />

              <Text style={styles.retryText}>
                {t.retry}
              </Text>
            </TouchableOpacity>
          </View>
        ) : filteredData.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="leaf-outline"
              size={50}
              color={COLORS.secondaryText}
            />

            <Text style={styles.emptyTitle}>
              {t.noData}
            </Text>

            <Text style={styles.emptySubtitle}>
              {t.noDataSub}
            </Text>
          </View>
        ) : (
          filteredData.map((item) => (
            <View
              key={item.id}
              style={styles.marketCard}
            >
              <View style={styles.cardHeader}>
                <View style={styles.cropIcon}>
                  <Ionicons
                    name="leaf"
                    size={23}
                    color={COLORS.primary}
                  />
                </View>

                <View style={styles.cropInfo}>
                  <Text style={styles.cropName}>
                    {getCropName(item)}
                  </Text>

                  <View style={styles.locationRow}>
                    <Ionicons
                      name="location-outline"
                      size={14}
                      color={COLORS.secondaryText}
                    />

                    <Text style={styles.locationText}>
                      {item.market}, {item.district}
                    </Text>
                  </View>
                </View>

                <View style={styles.dateBadge}>
                  <Text style={styles.dateText}>
                    {formatDate(item.priceDate)}
                  </Text>
                </View>
              </View>

              <View style={styles.priceContainer}>
                <View style={styles.priceBox}>
                  <Text style={styles.priceLabel}>
                    {t.min}
                  </Text>

                  <Text style={styles.priceValue}>
                    {formatPrice(item.minPrice)}
                  </Text>
                </View>

                <View style={styles.priceBox}>
                  <Text style={styles.priceLabel}>
                    {t.max}
                  </Text>

                  <Text style={styles.priceValue}>
                    {formatPrice(item.maxPrice)}
                  </Text>
                </View>

                <View style={[styles.priceBox, styles.modalPriceBox]}>
                  <Text style={styles.modalLabel}>
                    {t.modal}
                  </Text>

                  <Text style={styles.modalValue}>
                    {formatPrice(item.modalPrice)}
                  </Text>
                </View>
              </View>

              <View style={styles.cardFooter}>
                <Text style={styles.footerLocation}>
                  {item.state}
                </Text>

                <Text style={styles.footerUnit}>
                  {item.unit || t.quintal}
                </Text>
              </View>

              {item.source ? (
                <Text style={styles.sourceText}>
                  {t.source}: {item.source}
                </Text>
              ) : null}
            </View>
          ))
        )}

        <View style={{ height: 25 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    marginTop:10
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 25
  },

  heading: {

    marginBottom: 14
  },

  headingSubtitle: {
    fontSize: 13,
    color: COLORS.secondaryText
  },

  nearbyButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    marginBottom: 17
  },

  nearbyButtonIcon: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: "#E8F5E9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12
  },

  nearbyButtonInfo: {
    flex: 1,
    minWidth: 0
  },

  nearbyButtonTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text
  },

  nearbyButtonSubtitle: {
    fontSize: 11,
    color: COLORS.secondaryText,
    marginTop: 4
  },

  notice: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#FFF7E6",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    gap: 9
  },

  noticeTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#925B0B"
  },

  noticeText: {
    fontSize: 11,
    color: "#925B0B",
    marginTop: 3,
    lineHeight: 16
  },

  syncInfo: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 11,
    marginBottom: 14,
    gap: 7
  },

  syncText: {
    fontSize: 11,
    color: COLORS.text,
    fontWeight: "600"
  },

  syncDate: {
    fontSize: 10,
    color: COLORS.secondaryText
  },

  searchContainer: {
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    gap: 9
  },

  searchInput: {
    flex: 1,
    minWidth: 0,
    fontSize: 14,
    color: COLORS.text
  },

  filterScroll: {
    marginTop: 16,
    maxHeight: 42
  },

  filterContent: {
    paddingRight: 8
  },

  filterButton: {
    paddingHorizontal: 17,
    paddingVertical: 10,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    marginRight: 9,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexShrink: 0
  },

  activeFilter: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary
  },

  filterText: {
    color: COLORS.secondaryText,
    fontSize: 12,
    fontWeight: "600"
  },

  activeFilterText: {
    color: COLORS.white
  },

  resultHeading: {
    marginTop: 22,
    marginBottom: 13
  },

  resultTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text
  },

  resultCount: {
    fontSize: 11,
    color: COLORS.secondaryText,
    marginTop: 4
  },

  marketCard: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },

  cropIcon: {
    height: 43,
    width: 43,
    borderRadius: 12,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center"
  },

  cropInfo: {
    flex: 1,
    minWidth: 0
  },

  cropName: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    gap: 3
  },

  locationText: {
    fontSize: 11,
    color: COLORS.secondaryText,
    flexShrink: 1
  },

  dateBadge: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 7,
    paddingVertical: 6,
    borderRadius: 7,
    flexShrink: 0
  },

  dateText: {
    fontSize: 9,
    color: COLORS.secondaryText
  },

  priceContainer: {
    flexDirection: "row",
    marginTop: 17,
    gap: 7
  },

  priceBox: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderRadius: 9,
    paddingVertical: 11,
    alignItems: "center"
  },

  priceLabel: {
    fontSize: 10,
    color: COLORS.secondaryText
  },

  priceValue: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 5
  },

  modalPriceBox: {
    backgroundColor: "#E8F5E9"
  },

  modalLabel: {
    fontSize: 10,
    color: "#16803C"
  },

  modalValue: {
    fontSize: 12,
    fontWeight: "800",
    color: "#16803C",
    marginTop: 5
  },

  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginTop: 13,
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "space-between"
  },

  footerLocation: {
    fontSize: 11,
    color: COLORS.secondaryText
  },

  footerUnit: {
    fontSize: 11,
    color: COLORS.secondaryText
  },

  sourceText: {
    fontSize: 10,
    color: COLORS.secondaryText,
    marginTop: 8
  },

  statusContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 50
  },

  statusText: {
    fontSize: 13,
    color: COLORS.secondaryText,
    marginTop: 12,
    textAlign: "center"
  },

  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 45
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 12,
    textAlign: "center"
  },

  emptySubtitle: {
    fontSize: 12,
    color: COLORS.secondaryText,
    marginTop: 5,
    textAlign: "center"
  },

  retryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 9,
    marginTop: 18,
    gap: 7
  },

  retryText: {
    color: COLORS.white,
    fontWeight: "700",
    fontSize: 13
  }
});
