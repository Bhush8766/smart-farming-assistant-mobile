
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import COLORS from "../constants/colors";
import Header from "../components/Header";
import api from "../services/api";

const INCOME_CATEGORIES = [
  "Crop Sale",
  "Vegetable Sale",
  "Fruit Sale",
  "Milk Sale",
  "Other Income"
];

const EXPENSE_CATEGORIES = [
  "Seeds",
  "Fertilizers",
  "Pesticides",
  "Labour",
  "Equipment",
  "Irrigation",
  "Transportation",
  "Other Expense"
];

const AddFarmTransactionScreen = ({ navigation, route }) => {
  const initialType = route?.params?.type || "income";

  const [type, setType] = useState(initialType);
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [crop, setCrop] = useState("");
  const [transactionDate, setTransactionDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [saving, setSaving] = useState(false);

  const categories =
    type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleSubmit = async () => {
    if (!category) {
      Alert.alert("Required", "Please select a category.");
      return;
    }

    if (!amount || Number(amount) <= 0 || !Number.isFinite(Number(amount))) {
      Alert.alert("Invalid Amount", "Please enter a valid amount.");
      return;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(transactionDate)) {
      Alert.alert("Invalid Date", "Use the date format YYYY-MM-DD.");
      return;
    }

    const parsedDate = new Date(`${transactionDate}T12:00:00`);

    if (Number.isNaN(parsedDate.getTime())) {
      Alert.alert("Invalid Date", "Please enter a valid date.");
      return;
    }

    try {
      setSaving(true);

      await api.post("/farm-transactions", {
        type,
        category,
        amount: Number(amount),
        description: description.trim(),
        crop: crop.trim(),
        transactionDate: parsedDate.toISOString()
      });

      Alert.alert(
        "Success",
        `${type === "income" ? "Income" : "Expense"} added successfully.`,
        [
          {
            text: "OK",
            onPress: () => navigation.goBack()
          }
        ]
      );
    } catch (error) {
      Alert.alert(
        "Error",
        error.response?.data?.message ||
          "Unable to save transaction. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Add Transaction" />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.heading}>Record Farm Transaction</Text>
          <Text style={styles.subtitle}>
            Keep track of your farming money.
          </Text>

          <View style={styles.typeContainer}>
            <TouchableOpacity
              style={[
                styles.typeButton,
                type === "income" && styles.incomeActive
              ]}
              onPress={() => {
                setType("income");
                setCategory("");
              }}
            >
              <Ionicons
                name="trending-up"
                size={20}
                color={type === "income" ? "#FFFFFF" : "#219653"}
              />
              <Text
                style={[
                  styles.typeText,
                  type === "income" && styles.activeTypeText
                ]}
              >
                Income
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.typeButton,
                type === "expense" && styles.expenseActive
              ]}
              onPress={() => {
                setType("expense");
                setCategory("");
              }}
            >
              <Ionicons
                name="trending-down"
                size={20}
                color={type === "expense" ? "#FFFFFF" : "#E05252"}
              />
              <Text
                style={[
                  styles.typeText,
                  type === "expense" && styles.activeTypeText
                ]}
              >
                Expense
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Category *</Text>

          <View style={styles.categoryContainer}>
            {categories.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.categoryButton,
                  category === item && styles.categorySelected
                ]}
                onPress={() => setCategory(item)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    category === item && styles.categorySelectedText
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Amount (₹) *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter amount"
            placeholderTextColor={COLORS.placeholder}
            keyboardType="decimal-pad"
            value={amount}
            onChangeText={setAmount}
          />

          <Text style={styles.label}>Crop Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Example: Onion, Wheat, Tomato"
            placeholderTextColor={COLORS.placeholder}
            value={crop}
            onChangeText={setCrop}
          />

          <Text style={styles.label}>Transaction Date</Text>
          <TextInput
            style={styles.input}
            placeholder="YYYY-MM-DD"
            placeholderTextColor={COLORS.placeholder}
            value={transactionDate}
            onChangeText={setTransactionDate}
          />

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.descriptionInput]}
            placeholder="Enter transaction details"
            placeholderTextColor={COLORS.placeholder}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />

          <TouchableOpacity
            style={[
              styles.submitButton,
              type === "expense" && styles.expenseSubmit
            ]}
            onPress={handleSubmit}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Ionicons name="save-outline" size={20} color="#FFFFFF" />
                <Text style={styles.submitText}>
                  Save {type === "income" ? "Income" : "Expense"}
                </Text>
              </>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  content: {
    padding: 18,
    paddingBottom: 40
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.text
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.secondaryText,
    marginTop: 6,
    marginBottom: 22
  },
  typeContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 22
  },
  typeButton: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    padding: 14,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  incomeActive: {
    backgroundColor: "#219653",
    borderColor: "#219653"
  },
  expenseActive: {
    backgroundColor: "#E05252",
    borderColor: "#E05252"
  },
  typeText: {
    color: COLORS.text,
    fontWeight: "700"
  },
  activeTypeText: {
    color: "#FFFFFF"
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: 9,
    marginTop: 14
  },
  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9
  },
  categoryButton: {
    paddingVertical: 10,
    paddingHorizontal: 13,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  categorySelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary
  },
  categoryText: {
    fontSize: 12,
    color: COLORS.text
  },
  categorySelectedText: {
    color: "#FFFFFF",
    fontWeight: "700"
  },
  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 14,
    color: COLORS.text
  },
  descriptionInput: {
    height: 100
  },
  submitButton: {
    backgroundColor: "#219653",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
    padding: 16,
    borderRadius: 13,
    marginTop: 28
  },
  expenseSubmit: {
    backgroundColor: "#E05252"
  },
  submitText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700"
  }
});

export default AddFarmTransactionScreen;
