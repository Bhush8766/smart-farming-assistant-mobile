
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import COLORS from "../constants/colors";

const Header = ({
  title,
  subtitle,
  onBack,
  rightIcon,
  onRightPress
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        {onBack ? (
          <TouchableOpacity
            onPress={onBack}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <Ionicons
              name="arrow-back"
              size={23}
              color={COLORS.text}
            />
          </TouchableOpacity>
        ) : null}

        <View style={styles.titleContainer}>
          <Text style={styles.title}>{title}</Text>

          {subtitle ? (
            <Text style={styles.subtitle}>{subtitle}</Text>
          ) : null}
        </View>
      </View>

      {rightIcon && onRightPress ? (
        <TouchableOpacity
          onPress={onRightPress}
          style={styles.rightButton}
          activeOpacity={0.7}
        >
          <Ionicons
            name={rightIcon}
            size={23}
            color={COLORS.primary}
          />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    minHeight: 65,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    marginBottom: 12
  },
  leftSection: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center"
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12
  },
  titleContainer: {
    flex: 1
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.text
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.secondaryText,
    marginTop: 4
  },
  rightButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.primaryLight,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10
  }
});

export default Header;
