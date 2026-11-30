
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
import api from "../services/api";

const eventTranslations = {
  en: {
    title: "Farming Events",
    subtitle: "Discover agricultural events and programs",
    search: "Search events...",
    upcoming: "Upcoming Events",
    noEvents: "No Events Available",
    noEventsDescription:
      "There are no upcoming farming events at the moment.",
    error: "Error",
    loadError: "Unable to load events. Please try again.",
    date: "Date",
    time: "Time",
    location: "Location",
    description: "Description",
    eventDetails: "Event Details",
    free: "Free",
    register: "Register",
    registered: "Registration information",
    refresh: "Pull down to refresh"
  },

  mr: {
    title: "शेतीविषयक कार्यक्रम",
    subtitle: "शेतीविषयक कार्यक्रम आणि उपक्रम शोधा",
    search: "कार्यक्रम शोधा...",
    upcoming: "आगामी कार्यक्रम",
    noEvents: "कार्यक्रम उपलब्ध नाहीत",
    noEventsDescription:
      "सध्या कोणतेही आगामी शेतीविषयक कार्यक्रम उपलब्ध नाहीत.",
    error: "त्रुटी",
    loadError: "कार्यक्रम लोड करता आले नाहीत. कृपया पुन्हा प्रयत्न करा.",
    date: "तारीख",
    time: "वेळ",
    location: "ठिकाण",
    description: "वर्णन",
    eventDetails: "कार्यक्रमाची माहिती",
    free: "मोफत",
    register: "नोंदणी करा",
    registered: "नोंदणीची माहिती",
    refresh: "रिफ्रेश करण्यासाठी खाली ओढा"
  },

  hi: {
    title: "कृषि कार्यक्रम",
    subtitle: "कृषि कार्यक्रम और गतिविधियां खोजें",
    search: "कार्यक्रम खोजें...",
    upcoming: "आगामी कार्यक्रम",
    noEvents: "कोई कार्यक्रम उपलब्ध नहीं है",
    noEventsDescription:
      "फिलहाल कोई आगामी कृषि कार्यक्रम उपलब्ध नहीं है।",
    error: "त्रुटि",
    loadError: "कार्यक्रम लोड नहीं हो सके। कृपया फिर से प्रयास करें।",
    date: "तारीख",
    time: "समय",
    location: "स्थान",
    description: "विवरण",
    eventDetails: "कार्यक्रम का विवरण",
    free: "निःशुल्क",
    register: "पंजीकरण करें",
    registered: "पंजीकरण की जानकारी",
    refresh: "रीफ्रेश करने के लिए नीचे खींचें"
  }
};

const getEventDate = (event) => {
  const date = event.date || event.eventDate || event.startDate;

  if (!date) return "-";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return String(date);
  }

  return parsedDate.toLocaleDateString();
};

export default function EventScreen() {
  const { i18n } = useTranslation();

  const language = (
    i18n.resolvedLanguage ||
    i18n.language ||
    "en"
  ).split("-")[0];

  const labels =
    eventTranslations[language] || eventTranslations.en;

  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchEvents = async () => {
    try {
      const response = await api.get("/events");

      const eventData =
        response.data.events ||
        response.data.data ||
        response.data;

      setEvents(Array.isArray(eventData) ? eventData : []);
    } catch (error) {
      console.log("Fetch events error:", error.message);

      Alert.alert(labels.error, labels.loadError);
    }
  };

  useFocusEffect(
    useCallback(() => {
      const loadData = async () => {
        setLoading(true);
        await fetchEvents();
        setLoading(false);
      };

      loadData();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchEvents();
    setRefreshing(false);
  };

  const filteredEvents = events.filter((event) => {
    const title = event.title || event.eventName || "";
    const location = event.location || event.venue || "";

    return (
      title.toLowerCase().includes(search.toLowerCase()) ||
      location.toLowerCase().includes(search.toLowerCase())
    );
  });

  const showEventDetails = (event) => {
    Alert.alert(
      event.title || event.eventName || labels.eventDetails,
      `${labels.description}: ${
        event.description || "-"
      }\n\n${labels.date}: ${getEventDate(event)}\n\n${
        labels.location
      }: ${event.location || event.venue || "-"}`
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIcon}>
        <Ionicons
          name="calendar-outline"
          size={42}
          color={COLORS.primary}
        />
      </View>

      <Text style={styles.emptyTitle}>
        {labels.noEvents}
      </Text>

      <Text style={styles.emptyDescription}>
        {labels.noEventsDescription}
      </Text>
    </View>
  );

  const renderEventCard = (event, index) => {
    const eventTitle =
      event.title || event.eventName || "Farming Event";

    const eventLocation =
      event.location || event.venue || "-";

    const eventTime =
      event.time || event.eventTime || "-";

    return (
      <TouchableOpacity
        key={event._id || event.id || index}
        style={styles.eventCard}
        activeOpacity={0.8}
        onPress={() => showEventDetails(event)}
      >
        <View style={styles.eventTop}>
          <View style={styles.eventIcon}>
            <Ionicons
              name="leaf-outline"
              size={27}
              color={COLORS.primary}
            />
          </View>

          <View style={styles.eventTitleContainer}>
            <Text style={styles.eventTitle}>
              {eventTitle}
            </Text>

            <Text style={styles.eventCategory}>
              {event.category || event.type || "Agriculture"}
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={21}
            color={COLORS.secondaryText}
          />
        </View>

        <Text
          style={styles.eventDescription}
          numberOfLines={3}
        >
          {event.description || "-"}
        </Text>

        <View style={styles.eventInfo}>
          <View style={styles.infoItem}>
            <Ionicons
              name="calendar-outline"
              size={16}
              color={COLORS.primary}
            />

            <Text style={styles.infoText}>
              {getEventDate(event)}
            </Text>
          </View>

          <View style={styles.infoItem}>
            <Ionicons
              name="time-outline"
              size={16}
              color={COLORS.primary}
            />

            <Text style={styles.infoText}>
              {eventTime}
            </Text>
          </View>

          <View style={styles.infoItem}>
            <Ionicons
              name="location-outline"
              size={16}
              color={COLORS.primary}
            />

            <Text style={styles.infoText}>
              {eventLocation}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.detailsButton}
          onPress={() => showEventDetails(event)}
        >
          <Text style={styles.detailsButtonText}>
            {labels.eventDetails}
          </Text>

          <Ionicons
            name="arrow-forward"
            size={16}
            color={COLORS.primary}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    );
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
            <TouchableOpacity
              onPress={() => setSearch("")}
            >
              <Ionicons
                name="close-circle"
                size={20}
                color={COLORS.secondaryText}
              />
            </TouchableOpacity>
          )}
        </View>

        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionIcon}>
            <Ionicons
              name="calendar"
              size={21}
              color={COLORS.primary}
            />
          </View>

          <Text style={styles.sectionTitle}>
            {labels.upcoming}
          </Text>

          <Text style={styles.eventCount}>
            {events.length}
          </Text>
        </View>

        {/* Event List */}
        {loading ? (
          <ActivityIndicator
            size="large"
            color={COLORS.primary}
            style={styles.loader}
          />
        ) : filteredEvents.length > 0 ? (
          filteredEvents.map(renderEventCard)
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
    marginTop: 5,
    marginBottom: 24
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    marginLeft: 10
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 17
  },

  sectionIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.primaryLight,
    justifyContent: "center",
    alignItems: "center"
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.text,
    marginLeft: 10,
    flex: 1
  },

  eventCount: {
    backgroundColor: COLORS.primaryLight,
    color: COLORS.primaryDark,
    fontSize: 13,
    fontWeight: "800",
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 9
  },

  loader: {
    marginTop: 50
  },

  eventCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: COLORS.border
  },

  eventTop: {
    flexDirection: "row",
    alignItems: "center"
  },

  eventIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.primaryLight,
    justifyContent: "center",
    alignItems: "center"
  },

  eventTitleContainer: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8
  },

  eventTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: COLORS.text
  },

  eventCategory: {
    fontSize: 11,
    color: COLORS.primary,
    marginTop: 4,
    fontWeight: "600"
  },

  eventDescription: {
    fontSize: 12,
    color: COLORS.secondaryText,
    lineHeight: 19,
    marginTop: 14
  },

  eventInfo: {
    marginTop: 15,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: 10
  },

  infoItem: {
    flexDirection: "row",
    alignItems: "center"
  },

  infoText: {
    fontSize: 12,
    color: COLORS.secondaryText,
    marginLeft: 9,
    flex: 1
  },

  detailsButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primaryLight,
    padding: 12,
    borderRadius: 10,
    marginTop: 15,
    gap: 8
  },

  detailsButtonText: {
    color: COLORS.primaryDark,
    fontSize: 13,
    fontWeight: "700"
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
    marginTop: 8
  }
});
