import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  ScrollView,
} from "react-native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import Header from "./Header";

const History = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <Header />

      <ScrollView
        contentContainerStyle={{ paddingTop: 70, paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Card */}
        <View style={styles.topCard}>
          <View style={styles.topLeft}>
            <View>
              <Text style={styles.goldTitle}>Gold Saving</Text>
              <Image
                source={require("@/assets/box.webp")}
                style={styles.goldImg}
              />
            </View>

            <View>
              <Text style={styles.mainText}>
                Start your Gold Saving today
              </Text>
              <Text style={styles.subText}>
                Save daily and grow your wealth
              </Text>
            </View>
          </View>

          <Pressable style={styles.saveBtn}>
            <Text style={styles.saveBtnText}>Save Daily</Text>
          </Pressable>
        </View>

        {/* History badge */}
        <View style={styles.historyBadge}>
          <Feather name="clock" size={12} color="#d1d5db" />
          <Text style={styles.historyText}>History</Text>
        </View>

        {/* History list */}
        <View style={styles.listCard}>
          {transactions.map((tx, index) => (
            <View key={index} style={styles.txRow}>
              <View style={styles.leftRow}>
                {tx.type === "credit" ? (
                  <MaterialCommunityIcons
                    name="arrow-down-circle"
                    size={26}
                    color="#4ade80"
                  />
                ) : (
                  <MaterialCommunityIcons
                    name="arrow-up-circle"
                    size={26}
                    color="#f87171"
                  />
                )}

                <View>
                  <Text style={styles.txName}>{tx.name}</Text>
                  <View style={styles.dateRow}>
                    <Feather name="clock" size={12} color="#9ca3af" />
                    <Text style={styles.txDate}>{tx.date}</Text>
                  </View>
                </View>
              </View>

              <Text
                style={[
                  styles.amount,
                  { color: tx.type === "credit" ? "#4ade80" : "#f87171" },
                ]}
              >
                {tx.amount}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default History;
const transactions = [
  { id: 1, name: "Deposit", date: "Oct 10, 2025", amount: "+ ₹2,000", type: "credit" },
  { id: 2, name: "Withdrawal", date: "Oct 8, 2025", amount: "- ₹500", type: "debit" },
  { id: 3, name: "Spin Reward", date: "Oct 6, 2025", amount: "+ ₹100", type: "credit" },
  { id: 4, name: "Referral Bonus", date: "Oct 2, 2025", amount: "+ ₹50", type: "credit" },
  { id: 5, name: "Referral Bonus", date: "Oct 2, 2025", amount: "+ ₹50", type: "credit" },
  { id: 6, name: "Referral Bonus", date: "Oct 2, 2025", amount: "+ ₹50", type: "credit" },
  { id: 7, name: "Referral Bonus", date: "Oct 2, 2025", amount: "+ ₹50", type: "credit" },
  { id: 8, name: "Referral Bonus", date: "Oct 2, 2025", amount: "+ ₹50", type: "credit" },
];
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#473b74",
  },

  topCard: {
    backgroundColor: "#1a003d",
    margin: 16,
    padding: 16,
    borderRadius: 16,
  },

  topLeft: {
    flexDirection: "row",
    gap: 14,
    alignItems: "center",
    marginBottom: 14,
  },

  goldTitle: {
    color: "white",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 6,
  },

  goldImg: {
    width: 70,
    height: 70,
    borderRadius: 12,
  },

  mainText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },

  subText: {
    color: "#d1d5db",
    fontSize: 12,
    marginTop: 4,
  },

  saveBtn: {
    backgroundColor: "#7c3aed",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },

  saveBtnText: {
    color: "white",
    fontSize: 12,
    fontWeight: "700",
  },

  historyBadge: {
    alignSelf: "center",
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
    backgroundColor: "#2a003d",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 10,
  },

  historyText: {
    color: "#d1d5db",
    fontSize: 11,
    fontWeight: "600",
  },

  listCard: {
    backgroundColor: "#1a003d",
    borderRadius: 16,
    marginHorizontal: 16,
    overflow: "hidden",
  },

  txRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.08)",
  },

  leftRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  txName: {
    color: "white",
    fontWeight: "600",
    fontSize: 13,
  },

  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },

  txDate: {
    color: "#9ca3af",
    fontSize: 11,
  },

  amount: {
    fontWeight: "700",
    fontSize: 13,
  },
});
