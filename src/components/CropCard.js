
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import COLORS from "../constants/colors";

const CropCard = ({ crop, onPress }) => {
  const cropName = crop?.cropName || crop?.name || "Unknown Crop";
  const area = crop?.area || crop?.landArea || 0;
  const plantingDate = crop?.plantingDate
    ? new Date(crop.plantingDate).toLocaleDateString("en-IN")
    : "Not specified";

  const status = crop?.status || "Growing";

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <View style={styles.topRow}>
        <View style={styles.iconContainer}>
          <Ionicons
            name="leaf"
            size={25}
            color={COLORS.primary}
          />
        </View>

        <View style={styles.cropInfo}>
          <Text style={styles.cropName}>{cropName}</Text>
          <Text style={styles.cropType}>
            {crop?.cropType || crop?.category || "Farm Crop"}
          </Text>
        </View>

        <View style={styles.arrowContainer}>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={COLORS.secondaryText}
          />
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.detailsRow}>
        <View style={styles.detailItem}>
          <Ionicons
            name="resize-outline"
            size={17}
            color={COLORS.secondaryText}
          />
          <Text style={styles.detailText}>
            {area} acres
          </Text>
        </View>

        <View style={styles.detailItem}>
          <Ionicons
            name="calendar-outline"
            size={17}
            color={COLORS.secondaryText}
          />
          <Text style={styles.detailText}>
            {plantingDate}
          </Text>
        </View>
      </View>

      <View style={styles.bottomRow}>
        <Text style={styles.statusLabel}>Current Status</Text>

        <View style={styles.statusBadge}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>{status}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center"
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.primaryLight,
    justifyContent: "center",
    alignItems: "center"
  },
  cropInfo: {
    flex: 1,
    marginLeft: 12
  },
  cropName: {
    fontSize: 17,
    fontWeight: "700",
    color: COLORS.text
  },
  cropType: {
    fontSize: 12,
    color: COLORS.secondaryText,
    marginTop: 4
  },
  arrowContainer: {
    paddingLeft: 8
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14
  },
  detailsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 10
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6
  },
  detailText: {
    fontSize: 12,
    color: COLORS.secondaryText
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16
  },
  statusLabel: {
    fontSize: 12,
    color: COLORS.secondaryText
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.success,
    marginRight: 6
  },
  statusText: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.primaryDark
  }
});

export default CropCard;
