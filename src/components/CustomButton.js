
import React from "react";
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet
} from "react-native";

import COLORS from "../constants/colors";

const CustomButton = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  backgroundColor = COLORS.primary,
  textColor = COLORS.white,
  style,
  textStyle
}) => {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={isDisabled}
      style={[
        styles.button,
        { backgroundColor: isDisabled ? "#9DB9A3" : backgroundColor },
        style
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} size="small" />
      ) : (
        <Text style={[styles.buttonText, { color: textColor }, textStyle]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: "100%",
    minHeight: 50,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 12,
    marginVertical: 8
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center"
  }
});

export default CustomButton;
