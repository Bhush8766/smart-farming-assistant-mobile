
import React, { useState, useCallback } from "react";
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
import { useFocusEffect } from "@react-navigation/native";
import { useTranslation } from "react-i18next";

import COLORS from "../constants/colors";
import Header from "../components/Header";
import api from "../services/api";

const FarmFinanceScreen = ({ navigation }) => {
  const { t } = useTranslation();

  const [summary, setSummary] = useState({
    income: 0,
    expense: 0,
    profit: 0
  });

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchFinanceData = async () => {
    try {
      const [summaryResponse, transactionResponse] = await Promise.all([
        api.get("/farm-transactions/summary"),
        api.get("/farm-transactions")
      ]);

      setSummary(summaryResponse.data.data);
      setTransactions(transactionResponse.data.data || []);
    } catch (error) {
      console.log(
        "Finance data error:",
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchFinanceData();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    fetchFinanceData();
  };

  const formatAmount = (amount) => {
    return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  const renderSummaryCard = (title, amount, icon, color) => (
    <View style={styles.summaryCard}>
      <View style={[styles.iconCircle, { backgroundColor: color + "20" }]}>
        <Ionicons name={icon} size={21} color={color} />
      </View>

      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardAmount}>{formatAmount(amount)}</Text>
    </View>
  );

  const renderTransaction = (item) => {
    const isIncome = item.type === "income";

    return (
      <View key={item._id} style={styles.transactionCard}>
        <View
          style={[
            styles.transactionIcon,
            {
              backgroundColor: isIncome ? "#E5F7EC" : "#FCE8E8"
            }
          ]}
        >
          <Ionicons
            name={isIncome ? "trending-up" : "trending-down"}
            size={20}
            color={isIncome ? "#219653" : "#E05252"}
          />
        </View>

        <View style={styles.transactionInfo}>
          <Text style={styles.transactionCategory}>
            {item.category}
          </Text>

          <Text style={styles.transactionDescription}>
            {item.description || item.crop || "Farm transaction"}
          </Text>

          <Text style={styles.transactionDate}>
            {formatDate(item.transactionDate)}
          </Text>
        </View>

        <Text
          style={[
            styles.transactionAmount,
            { color: isIncome ? "#219653" : "#E05252" }
          ]}
        >
          {isIncome ? "+" : "-"}
          {formatAmount(item.amount)}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header title="Farm Finance" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }
      >
        <View style={styles.heading}>
          <Text style={styles.headingTitle}>Farm Financial Overview</Text>
          <Text style={styles.headingSubtitle}>
            Track your farming income and expenses
          </Text>
        </View>

        {loading ? (
          <ActivityIndicator
            size="large"
            color={COLORS.primary}
            style={styles.loader}
          />
        ) : (
          <>
            <View style={styles.summaryGrid}>
              {renderSummaryCard(
                "Total Income",
                summary.income,
                "wallet",
                "#219653"
              )}

              {renderSummaryCard(
                "Total Expenses",
                summary.expense,
                "receipt",
                "#E05252"
              )}
            </View>

            <View style={styles.profitCard}>
              <Text style={styles.profitLabel}>Net Profit / Loss</Text>

              <Text
                style={[
                  styles.profitAmount,
                  {
                    color:
                      summary.profit >= 0 ? "#FFFFFF" : "#FFE0E0"
                  }
                ]}
              >
                {formatAmount(summary.profit)}
              </Text>

              <Text style={styles.profitDescription}>
                Total income minus total expenses
              </Text>
            </View>

            <View style={styles.actionRow}>
              <TouchableOpacity
                style={[styles.actionButton, styles.incomeButton]}
                onPress={() =>
                  navigation.navigate("AddFarmTransaction", {
                    type: "income"
                  })
                }
              >
                <Ionicons name="add-circle" size={20} color="#FFFFFF" />
                <Text style={styles.actionText}>Add Income</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionButton, styles.expenseButton]}
                onPress={() =>
                  navigation.navigate("AddFarmTransaction", {
                    type: "expense"
                  })
                }
              >
                <Ionicons name="remove-circle" size={20} color="#FFFFFF" />
                <Text style={styles.actionText}>Add Expense</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Transactions</Text>
              <Text style={styles.transactionCount}>
                {transactions.length} records
              </Text>
            </View>

            {transactions.length === 0 ? (
              <View style={styles.emptyCard}>
                <Ionicons
                  name="receipt-outline"
                  size={42}
                  color={COLORS.secondaryText}
                />
                <Text style={styles.emptyTitle}>No transactions yet</Text>
                <Text style={styles.emptySubtitle}>
                  Add your first income or expense to get started.
                </Text>
              </View>
            ) : (
              transactions.map(renderTransaction)
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 35
  },
  heading: {
    marginBottom: 20
  },
  headingTitle: {
    fontSize: 21,
    fontWeight: "700",
    color: COLORS.text
  },
  headingSubtitle: {
    fontSize: 13,
    color: COLORS.secondaryText,
    marginTop: 5
  },
  summaryGrid: {
    flexDirection: "row",
    gap: 12
  },
  summaryCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12
  },
  cardTitle: {
    fontSize: 12,
    color: COLORS.secondaryText
  },
  cardAmount: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 7
  },
  profitCard: {
    backgroundColor: COLORS.primary,
    padding: 20,
    borderRadius: 18,
    marginTop: 15
  },
  profitLabel: {
    color: "#FFFFFF",
    fontSize: 14
  },
  profitAmount: {
    fontSize: 29,
    fontWeight: "800",
    marginTop: 9
  },
  profitDescription: {
    color: "#FFFFFF",
    opacity: 0.85,
    fontSize: 12,
    marginTop: 5
  },
  actionRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 12,
    gap: 7
  },
  incomeButton: {
    backgroundColor: "#219653"
  },
  expenseButton: {
    backgroundColor: "#E05252"
  },
  actionText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 25,
    marginBottom: 13
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text
  },
  transactionCount: {
    fontSize: 12,
    color: COLORS.secondaryText
  },
  transactionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 13,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border
  },
  transactionIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center"
  },
  transactionInfo: {
    flex: 1,
    marginLeft: 11
  },
  transactionCategory: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text
  },
  transactionDescription: {
    fontSize: 12,
    color: COLORS.secondaryText,
    marginTop: 3
  },
  transactionDate: {
    fontSize: 11,
    color: COLORS.secondaryText,
    marginTop: 4
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: "700",
    marginLeft: 6
  },
  emptyCard: {
    backgroundColor: COLORS.white,
    padding: 28,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 12
  },
  emptySubtitle: {
    fontSize: 12,
    color: COLORS.secondaryText,
    textAlign: "center",
    marginTop: 6
  },
  loader: {
    marginTop: 60
  }
});

export default FarmFinanceScreen;
