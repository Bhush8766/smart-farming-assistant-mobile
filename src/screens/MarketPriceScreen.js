
import React, {
  useState,
  useMemo,
  useEffect,
  useCallback
} from "react";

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
import { useTranslation } from "react-i18next";
import * as Location from "expo-location";

import COLORS from "../constants/colors";
import Header from "../components/Header";
import api from "../services/api";

const translations = {
  en: {
    title: "Nearby Markets",
    subtitle: "Find agricultural markets near your location",
    radius: "Search Radius",
    find: "Find Nearby Markets",
    finding: "Finding nearby markets...",
    permission: "Location permission is required to find nearby markets.",
    locationError: "Unable to get your location. Please try again.",
    noMarkets: "No Nearby Markets Found",
    noMarketsSub: "Try increasing the search radius or refreshing.",
    marketCount: "markets found",
    availablePrices: "Available Crop Prices",
    noPrices: "Price data unavailable for this market.",
    compare: "Compare Crop Prices",
    compareSub: "Compare modal prices across nearby markets",
    selectCrop: "Select Crop",
    highest: "Highest",
    minimum: "Minimum",
    maximum: "Maximum",
    modal: "Modal",
    noCropPrices: "No crop price records are currently available for these nearby markets.",
    noPriceForCrop: "Price data unavailable for this crop.",
    comparisonNote: "Highest refers to the highest available modal price, not necessarily the most profitable market after transport and other expenses.",
    marketDate: "Market date",
    kmAway: "km away",
    retry: "Try Again",
    locationRequired: "Location permission is required.",
    emptyTitle: "Find Markets Near You",
    emptyText: "Select a search radius and tap the button to discover nearby markets.",
    quintal: "Per Quintal"
  },

  mr: {
    title: "जवळील बाजार समित्या",
    subtitle: "तुमच्या ठिकाणाजवळील कृषी बाजार शोधा",
    radius: "शोध त्रिज्या",
    find: "जवळील बाजार शोधा",
    finding: "जवळील बाजार शोधत आहे...",
    permission: "जवळील बाजार शोधण्यासाठी लोकेशन परवानगी आवश्यक आहे.",
    locationError: "तुमचे स्थान मिळवता आले नाही. पुन्हा प्रयत्न करा.",
    noMarkets: "जवळील बाजार सापडले नाहीत",
    noMarketsSub: "शोध त्रिज्या वाढवा किंवा पुन्हा प्रयत्न करा.",
    marketCount: "बाजार सापडले",
    availablePrices: "उपलब्ध पीक बाजारभाव",
    noPrices: "या बाजारासाठी अद्याप पीक बाजारभाव उपलब्ध नाहीत.",
    compare: "पीक बाजारभाव तुलना",
    compareSub: "जवळील बाजारांमधील मोडल भावांची तुलना करा",
    selectCrop: "पीक निवडा",
    highest: "सर्वाधिक",
    minimum: "किमान",
    maximum: "कमाल",
    modal: "मोडल",
    noCropPrices: "या जवळील बाजारांसाठी सध्या पीक बाजारभाव उपलब्ध नाहीत.",
    noPriceForCrop: "या पिकासाठी बाजारभाव उपलब्ध नाहीत.",
    comparisonNote: "सर्वाधिक मोडल भाव म्हणजे वाहतूक आणि इतर खर्चानंतर सर्वाधिक नफा असेलच असे नाही.",
    marketDate: "बाजार तारीख",
    kmAway: "किमी दूर",
    retry: "पुन्हा प्रयत्न करा",
    locationRequired: "लोकेशन परवानगी आवश्यक आहे.",
    emptyTitle: "जवळील बाजार शोधा",
    emptyText: "शोध त्रिज्या निवडा आणि जवळील बाजार शोधण्यासाठी बटण दाबा.",
    quintal: "प्रति क्विंटल"
  },

  hi: {
    title: "नजदीकी मंडियां",
    subtitle: "अपने स्थान के पास कृषि बाजार खोजें",
    radius: "खोज का दायरा",
    find: "नजदीकी मंडियां खोजें",
    finding: "नजदीकी मंडियां खोजी जा रही हैं...",
    permission: "नजदीकी मंडियां खोजने के लिए लोकेशन अनुमति जरूरी है।",
    locationError: "आपकी लोकेशन प्राप्त नहीं हो सकी। फिर से कोशिश करें।",
    noMarkets: "कोई नजदीकी मंडी नहीं मिली",
    noMarketsSub: "खोज का दायरा बढ़ाएं या फिर से कोशिश करें।",
    marketCount: "मंडियां मिलीं",
    availablePrices: "उपलब्ध फसल भाव",
    noPrices: "इस मंडी के लिए अभी भाव उपलब्ध नहीं हैं।",
    compare: "फसल भाव की तुलना करें",
    compareSub: "नजदीकी मंडियों में मोडल भाव की तुलना करें",
    selectCrop: "फसल चुनें",
    highest: "सबसे अधिक",
    minimum: "न्यूनतम",
    maximum: "अधिकतम",
    modal: "मोडल",
    noCropPrices: "इन नजदीकी मंडियों के लिए अभी फसल के भाव उपलब्ध नहीं हैं।",
    noPriceForCrop: "इस फसल के लिए भाव उपलब्ध नहीं हैं।",
    comparisonNote: "सबसे अधिक मोडल भाव का मतलब यह नहीं है कि परिवहन और अन्य खर्चों के बाद वही सबसे अधिक लाभदायक बाजार होगा।",
    marketDate: "बाजार तारीख",
    kmAway: "किमी दूर",
    retry: "फिर कोशिश करें",
    locationRequired: "लोकेशन अनुमति जरूरी है।",
    emptyTitle: "अपने पास की मंडियां खोजें",
    emptyText: "खोज का दायरा चुनें और नजदीकी मंडियां खोजने के लिए बटन दबाएं।",
    quintal: "प्रति क्विंटल"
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

const getNearbyPriceList = (market) => {
  if (Array.isArray(market.prices)) return market.prices;
  if (Array.isArray(market.latestPrices)) return market.latestPrices;
  if (Array.isArray(market.marketPrices)) return market.marketPrices;
  return [];
};

export default function MarketPriceScreen({ navigation }) {
  const { i18n } = useTranslation();

  const language = (
    i18n.resolvedLanguage ||
    i18n.language ||
    "en"
  ).split("-")[0];

  const t = translations[language] || translations.en;

  const [nearbyMarkets, setNearbyMarkets] = useState([]);
  const [nearbyLoading, setNearbyLoading] = useState(false);
  const [locationError, setLocationError] = useState("");

  const [radius, setRadius] = useState(50);
  const [locationCoords, setLocationCoords] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const [selectedCrop, setSelectedCrop] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const getCropName = (crop) => {
    const name = String(crop || "").trim();

    if (language === "mr") {
      return cropTranslations[name]?.mr || name;
    }

    if (language === "hi") {
      return cropTranslations[name]?.hi || name;
    }

    return name;
  };

  const formatPrice = (price) => {
    if (
      price === undefined ||
      price === null ||
      price === "" ||
      !Number.isFinite(Number(price))
    ) {
      return "N/A";
    }

    return `₹${Number(price).toLocaleString("en-IN")}`;
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-IN");
  };

  // Normalize distance values.
  // distanceInKm and distanceKm are treated as kilometres.
  // GeoJSON $geoNear distance is normally returned in metres.
  const getDistanceKm = (market) => {
    const kmValue =
      market.distanceInKm ??
      market.distanceKm;

    if (kmValue !== undefined && kmValue !== null) {
      const number = Number(kmValue);
      return Number.isFinite(number) ? number : null;
    }

    if (market.distance !== undefined && market.distance !== null) {
      const metres = Number(market.distance);
      return Number.isFinite(metres) ? metres / 1000 : null;
    }

    return null;
  };

  const fetchNearbyMarkets = useCallback(async () => {
    try {
      setNearbyLoading(true);
      setLocationError("");

      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (permission.status !== "granted") {
        setLocationError(t.permission);
        setNearbyMarkets([]);
        setHasSearched(false);
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced
      });

      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      setLocationCoords({ latitude, longitude });

      const response = await api.get("/nearby-markets", {
        params: {
          latitude,
          longitude,
          radius,
          limit: 100
        }
      });

      const responseData = response.data;

      let markets = [];

      if (Array.isArray(responseData?.data)) {
        markets = responseData.data;
      } else if (Array.isArray(responseData?.markets)) {
        markets = responseData.markets;
      } else if (Array.isArray(responseData)) {
        markets = responseData;
      }

      setNearbyMarkets(markets);
      setHasSearched(true);

    } catch (error) {
      console.error(
        "Nearby Markets API Error:",
        error.response?.data || error.message
      );

      setLocationError(
        error.response?.data?.message ||
        t.locationError
      );

      setNearbyMarkets([]);
      setHasSearched(false);

    } finally {
      setNearbyLoading(false);
    }
  }, [radius, t.permission, t.locationError]);

  // Automatically find nearby markets when this separate page opens.
  useEffect(() => {
    fetchNearbyMarkets();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      await fetchNearbyMarkets();
    } finally {
      setRefreshing(false);
    }
  }, [fetchNearbyMarkets]);

  const availableCrops = useMemo(() => {
    const crops = nearbyMarkets.flatMap((market) =>
      getNearbyPriceList(market).map((price) => price.crop)
    );

    return [
      ...new Set(
        crops
          .filter(Boolean)
          .map((crop) => String(crop).trim())
      )
    ].sort((a, b) => a.localeCompare(b));
  }, [nearbyMarkets]);

  useEffect(() => {
    if (availableCrops.length === 0) {
      setSelectedCrop("");
      return;
    }

    const exists = availableCrops.some(
      (crop) =>
        crop.toLowerCase() === selectedCrop.toLowerCase()
    );

    if (!exists) {
      setSelectedCrop(availableCrops[0]);
    }
  }, [availableCrops, selectedCrop]);

  const comparisonData = useMemo(() => {
    if (!selectedCrop) return [];

    const selected = selectedCrop.toLowerCase();

    return nearbyMarkets.map((market) => {
      const prices = getNearbyPriceList(market);

      const price = prices.find(
        (item) =>
          String(item.crop || "").trim().toLowerCase() === selected
      );

      return {
        marketId: market._id || market.id,
        marketName: market.name || market.market || "Agricultural Market",
        distance: getDistanceKm(market),
        price: price || null
      };
    });
  }, [nearbyMarkets, selectedCrop]);

  const highestModalPrice = useMemo(() => {
    const values = comparisonData
      .map((item) =>
        Number(item.price?.modalPrice ?? item.price?.modal_price)
      )
      .filter((value) => Number.isFinite(value) && value >= 0);

    if (values.length === 0) return null;

    return Math.max(...values);
  }, [comparisonData]);

  const renderNearbyCard = (market, index) => {
    const prices = getNearbyPriceList(market);
    const distance = getDistanceKm(market);

    return (
      <View
        style={styles.marketCard}
        key={market._id || market.id || index}
      >
        <View style={styles.cardHeader}>
          <View style={styles.marketIcon}>
            <Ionicons
              name="business-outline"
              size={23}
              color={COLORS.primary}
            />
          </View>

          <View style={styles.marketInfo}>
            <Text style={styles.marketName}>
              {market.name || market.market || "Agricultural Market"}
            </Text>

            <Text style={styles.marketDistrict}>
              {[market.district, market.state]
                .filter(Boolean)
                .join(", ")}
            </Text>

            {distance !== null && (
              <Text style={styles.distanceText}>
                <Ionicons
                  name="navigate-outline"
                  size={13}
                  color={COLORS.primary}
                />
                {"  "}
                {distance.toFixed(2)} {t.kmAway}
              </Text>
            )}
          </View>
        </View>

        <View style={styles.priceSection}>
          <Text style={styles.priceSectionTitle}>
            {t.availablePrices}
          </Text>

          {prices.length > 0 ? (
            prices.map((price, priceIndex) => (
              <View
                key={price._id || price.id || priceIndex}
                style={styles.cropPriceRow}
              >
                <Text style={styles.cropName}>
                  {getCropName(price.crop)}
                </Text>

                <View style={styles.cropPriceDetails}>
                  <Text style={styles.modalPrice}>
                    {formatPrice(
                      price.modalPrice ?? price.modal_price
                    )}
                  </Text>

                  <Text style={styles.minMaxText}>
                    {t.minimum}: {formatPrice(
                      price.minPrice ?? price.min_price
                    )}
                    {"  "}
                    {t.maximum}: {formatPrice(
                      price.maxPrice ?? price.max_price
                    )}
                  </Text>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.noPriceBox}>
              <Ionicons
                name="information-circle-outline"
                size={18}
                color="#D97706"
              />

              <Text style={styles.noPriceText}>
                {t.noPrices}
              </Text>
            </View>
          )}
        </View>
      </View>
    );
  };

  const renderPriceComparison = () => {
    if (availableCrops.length === 0) {
      return (
        <View style={styles.comparisonContainer}>
          <View style={styles.comparisonHeading}>
            <Ionicons
              name="git-compare-outline"
              size={23}
              color={COLORS.primary}
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.comparisonTitle}>
                {t.compare}
              </Text>

              <Text style={styles.comparisonSubtitle}>
                {t.compareSub}
              </Text>
            </View>
          </View>

          <Text style={styles.noPriceText}>
            {t.noCropPrices}
          </Text>
        </View>
      );
    }

    return (
      <View style={styles.comparisonContainer}>
        <View style={styles.comparisonHeading}>
          <View style={styles.comparisonHeadingIcon}>
            <Ionicons
              name="git-compare-outline"
              size={23}
              color={COLORS.primary}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.comparisonTitle}>
              {t.compare}
            </Text>

            <Text style={styles.comparisonSubtitle}>
              {t.compareSub}
            </Text>
          </View>
        </View>

        <Text style={styles.selectCropLabel}>
          {t.selectCrop}
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.cropSelector}
        >
          {availableCrops.map((crop) => (
            <TouchableOpacity
              key={crop}
              style={[
                styles.cropSelectorButton,
                selectedCrop === crop && styles.selectedCropButton
              ]}
              onPress={() => setSelectedCrop(crop)}
            >
              <Text
                style={[
                  styles.cropSelectorText,
                  selectedCrop === crop && styles.selectedCropText
                ]}
              >
                {getCropName(crop)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {selectedCrop ? (
          <>
            <View style={styles.comparisonSummary}>
              <Ionicons
                name="leaf-outline"
                size={19}
                color={COLORS.primary}
              />

              <Text style={styles.comparisonSummaryText}>
                {getCropName(selectedCrop)}
              </Text>
            </View>

            {comparisonData.map((item, index) => {
              const modal = Number(
                item.price?.modalPrice ?? item.price?.modal_price
              );

              const isHighest =
                item.price &&
                Number.isFinite(modal) &&
                modal >= 0 &&
                highestModalPrice !== null &&
                modal === highestModalPrice;

              return (
                <View
                  key={item.marketId || index}
                  style={[
                    styles.comparisonCard,
                    isHighest && styles.highestComparisonCard
                  ]}
                >
                  <View style={styles.comparisonMarketHeader}>
                    <View style={styles.comparisonMarketIcon}>
                      <Ionicons
                        name="storefront-outline"
                        size={20}
                        color={COLORS.primary}
                      />
                    </View>

                    <View style={{ flex: 1 }}>
                      <Text style={styles.comparisonMarketName}>
                        {item.marketName}
                      </Text>

                      {item.distance !== null && (
                        <Text style={styles.comparisonDistance}>
                          {item.distance.toFixed(2)} {t.kmAway}
                        </Text>
                      )}
                    </View>

                    {isHighest && (
                      <View style={styles.bestPriceBadge}>
                        <Ionicons
                          name="trophy"
                          size={12}
                          color="#16803C"
                        />

                        <Text style={styles.bestPriceBadgeText}>
                          {t.highest}
                        </Text>
                      </View>
                    )}
                  </View>

                  {item.price ? (
                    <View style={styles.comparisonPriceRow}>
                      <View style={styles.comparisonPriceBox}>
                        <Text style={styles.comparisonPriceLabel}>
                          {t.minimum}
                        </Text>

                        <Text style={styles.comparisonPriceValue}>
                          {formatPrice(
                            item.price.minPrice ?? item.price.min_price
                          )}
                        </Text>
                      </View>

                      <View style={styles.comparisonPriceBox}>
                        <Text style={styles.comparisonPriceLabel}>
                          {t.maximum}
                        </Text>

                        <Text style={styles.comparisonPriceValue}>
                          {formatPrice(
                            item.price.maxPrice ?? item.price.max_price
                          )}
                        </Text>
                      </View>

                      <View style={styles.comparisonPriceBox}>
                        <Text style={styles.comparisonPriceLabel}>
                          {t.modal}
                        </Text>

                        <Text
                          style={[
                            styles.comparisonPriceValue,
                            styles.comparisonModalPrice,
                            isHighest && styles.highestPriceText
                          ]}
                        >
                          {formatPrice(
                            item.price.modalPrice ?? item.price.modal_price
                          )}
                        </Text>
                      </View>
                    </View>
                  ) : (
                    <View style={styles.noPriceBox}>
                      <Ionicons
                        name="information-circle-outline"
                        size={18}
                        color="#D97706"
                      />

                      <Text style={styles.noPriceText}>
                        {t.noPriceForCrop}
                      </Text>
                    </View>
                  )}

                  {(item.price?.priceDate || item.price?.date) && (
                    <Text style={styles.comparisonDate}>
                      {t.marketDate}: {formatDate(
                        item.price.priceDate || item.price.date
                      )}
                    </Text>
                  )}
                </View>
              );
            })}

            <View style={styles.comparisonNote}>
              <Ionicons
                name="information-circle-outline"
                size={16}
                color={COLORS.secondaryText}
              />

              <Text style={styles.comparisonNoteText}>
                {t.comparisonNote}
              </Text>
            </View>
          </>
        ) : null}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header
        title={t.title}
        subtitle={t.subtitle}
        onBack={() => navigation.goBack()}
        rightIcon="refresh-outline"
        onRightPress={fetchNearbyMarkets}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[COLORS.primary]}
          />
        }
      >
        {/* Introduction */}
        <View style={styles.introCard}>
          <View style={styles.introIcon}>
            <Ionicons
              name="navigate-circle-outline"
              size={30}
              color={COLORS.primary}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.introTitle}>
              {t.title}
            </Text>

            <Text style={styles.introSubtitle}>
              {t.subtitle}
            </Text>
          </View>
        </View>

        {/* Radius selection */}
        <Text style={styles.sectionTitle}>
          {t.radius}
        </Text>

        <View style={styles.radiusContainer}>
          {[25, 50, 100, 150].map((value) => (
            <TouchableOpacity
              key={value}
              style={[
                styles.radiusButton,
                radius === value && styles.selectedRadius
              ]}
              onPress={() => setRadius(value)}
            >
              <Text
                style={[
                  styles.radiusText,
                  radius === value && styles.selectedRadiusText
                ]}
              >
                {value} km
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Find markets */}
        <TouchableOpacity
          style={styles.findButton}
          onPress={fetchNearbyMarkets}
          disabled={nearbyLoading}
          activeOpacity={0.85}
        >
          {nearbyLoading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <>
              <Ionicons
                name="location"
                size={19}
                color={COLORS.white}
              />

              <Text style={styles.findButtonText}>
                {t.find}
              </Text>
            </>
          )}
        </TouchableOpacity>

        {locationCoords && (
          <View style={styles.locationInfo}>
            <Ionicons
              name="checkmark-circle"
              size={16}
              color={COLORS.success}
            />

            <Text style={styles.locationInfoText}>
              Location detected successfully
            </Text>
          </View>
        )}

        {locationError ? (
          <View style={styles.errorBox}>
            <Ionicons
              name="alert-circle-outline"
              size={20}
              color={COLORS.danger}
            />

            <Text style={styles.errorText}>
              {locationError}
            </Text>
          </View>
        ) : null}

        {nearbyLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator
              size="large"
              color={COLORS.primary}
            />

            <Text style={styles.loadingText}>
              {t.finding}
            </Text>
          </View>
        ) : nearbyMarkets.length > 0 ? (
          <>
            <View style={styles.resultHeader}>
              <Text style={styles.sectionTitle}>
                {t.title}
              </Text>

              <Text style={styles.resultCount}>
                {nearbyMarkets.length} {t.marketCount}
              </Text>
            </View>

            {nearbyMarkets.map(renderNearbyCard)}

            {renderPriceComparison()}
          </>
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="map-outline"
              size={45}
              color={COLORS.secondaryText}
            />

            <Text style={styles.emptyTitle}>
              {hasSearched ? t.noMarkets : t.emptyTitle}
            </Text>

            <Text style={styles.emptyText}>
              {hasSearched ? t.noMarketsSub : t.emptyText}
            </Text>

            {hasSearched && (
              <TouchableOpacity
                style={styles.retryButton}
                onPress={fetchNearbyMarkets}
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
            )}
          </View>
        )}

        <Text style={styles.disclaimer}>
          Market prices are based on available published records and may not represent live trading prices. Prices are shown per quintal where applicable.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 30
  },

  introCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 13,
    marginTop: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  introIcon: {
    width: 48,
    height: 48,
    backgroundColor: "#E7F5E9",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12
  },

  introTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.text
  },

  introSubtitle: {
    fontSize: 12,
    color: COLORS.secondaryText,
    marginTop: 4,
    lineHeight: 18
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 10
  },

  radiusContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 16
  },

  radiusButton: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 9,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center"
  },

  selectedRadius: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary
  },

  radiusText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.text
  },

  selectedRadiusText: {
    color: COLORS.white
  },

  findButton: {
    height: 49,
    backgroundColor: COLORS.primary,
    borderRadius: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginBottom: 14
  },

  findButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "bold"
  },

  locationInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginBottom: 12
  },

  locationInfoText: {
    fontSize: 11,
    color: COLORS.success
  },

  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEECEC",
    padding: 12,
    borderRadius: 10,
    gap: 8,
    marginBottom: 15
  },

  errorText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.danger
  },

  loadingContainer: {
    alignItems: "center",
    paddingVertical: 40
  },

  loadingText: {
    fontSize: 13,
    color: COLORS.secondaryText,
    marginTop: 12
  },

  resultHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 17,
    marginBottom: 12
  },

  resultCount: {
    fontSize: 11,
    color: COLORS.secondaryText
  },

  marketCard: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 14,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11
  },

  marketIcon: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: "#E7F5E9",
    alignItems: "center",
    justifyContent: "center"
  },

  marketInfo: {
    flex: 1,
    minWidth: 0
  },

  marketName: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text
  },

  marketDistrict: {
    fontSize: 11,
    color: COLORS.secondaryText,
    marginTop: 4
  },

  distanceText: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: "600",
    marginTop: 5
  },

  priceSection: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 13,
    marginTop: 14
  },

  priceSectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 7
  },

  cropPriceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border
  },

  cropName: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.text,
    flex: 1,
    marginRight: 8
  },

  cropPriceDetails: {
    alignItems: "flex-end"
  },

  modalPrice: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.success
  },

  minMaxText: {
    fontSize: 9,
    color: COLORS.secondaryText,
    marginTop: 3
  },

  noPriceBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF7E6",
    padding: 11,
    borderRadius: 9,
    gap: 8
  },

  noPriceText: {
    flex: 1,
    fontSize: 12,
    color: "#9A6700",
    lineHeight: 18
  },

  comparisonContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 14,
    marginTop: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  comparisonHeading: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    gap: 11
  },

  comparisonHeadingIcon: {
    width: 43,
    height: 43,
    borderRadius: 11,
    backgroundColor: "#E7F5E9",
    alignItems: "center",
    justifyContent: "center"
  },

  comparisonTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text
  },

  comparisonSubtitle: {
    fontSize: 11,
    color: COLORS.secondaryText,
    marginTop: 4
  },

  selectCropLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 10
  },

  cropSelector: {
    marginBottom: 16
  },

  cropSelectorButton: {
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
    marginRight: 8
  },

  selectedCropButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary
  },

  cropSelectorText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.text
  },

  selectedCropText: {
    color: COLORS.white
  },

  comparisonSummary: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12
  },

  comparisonSummaryText: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text
  },

  comparisonCard: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 12,
    marginBottom: 11
  },

  highestComparisonCard: {
    borderColor: COLORS.success,
    borderWidth: 1.5
  },

  comparisonMarketHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 9
  },

  comparisonMarketIcon: {
    width: 37,
    height: 37,
    borderRadius: 10,
    backgroundColor: "#E7F5E9",
    justifyContent: "center",
    alignItems: "center"
  },

  comparisonMarketName: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text
  },

  comparisonDistance: {
    fontSize: 10,
    color: COLORS.secondaryText,
    marginTop: 3
  },

  bestPriceBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E5F5E9",
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 7,
    gap: 4
  },

  bestPriceBadgeText: {
    color: "#16803C",
    fontSize: 10,
    fontWeight: "700"
  },

  comparisonPriceRow: {
    flexDirection: "row",
    backgroundColor: COLORS.white,
    borderRadius: 9,
    paddingVertical: 12
  },

  comparisonPriceBox: {
    flex: 1,
    alignItems: "center"
  },

  comparisonPriceLabel: {
    fontSize: 10,
    color: COLORS.secondaryText,
    marginBottom: 6
  },

  comparisonPriceValue: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.text
  },

  comparisonModalPrice: {
    color: COLORS.success
  },

  highestPriceText: {
    color: "#16803C",
    fontWeight: "900"
  },

  comparisonDate: {
    fontSize: 10,
    color: COLORS.secondaryText,
    marginTop: 10
  },

  comparisonNote: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 7,
    marginTop: 7
  },

  comparisonNoteText: {
    flex: 1,
    fontSize: 10,
    color: COLORS.secondaryText,
    lineHeight: 15
  },

  emptyContainer: {
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 20
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
    marginTop: 12,
    textAlign: "center"
  },

  emptyText: {
    fontSize: 12,
    color: COLORS.secondaryText,
    textAlign: "center",
    marginTop: 6,
    lineHeight: 19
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
  },

  disclaimer: {
    fontSize: 10,
    color: COLORS.secondaryText,
    textAlign: "center",
    marginTop: 20,
    lineHeight: 16
  }
});
