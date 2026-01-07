import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Pressable,
  Dimensions,
} from "react-native";
import { CreditCard, PiggyBank, Shield, X, Zap } from "lucide-react-native";
import { Navigation } from "@/store/store";

const { width } = Dimensions.get("window");

const cards = [
  { id: 1, img: require("@/images/bhim.png"), title: "BHIM" },
  { id: 2, img: require("@/images/google-pay.png"), title: "GPay" },
  { id: 3, img: require("@/images/paytm.png"), title: "Paytm" },
  { id: 4, img: require("@/images/visa.png"), title: "Visa" },
];

export default function Saving() {
  const { setOpen } = Navigation();

  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Saving</Text>
        <Pressable onPress={() => setOpen("home")}>
          <X size={20} color="#9CA3AF" />
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Title */}
        <Text style={styles.title}>Let's Automate your Saving</Text>

        {/* Daily Saving Box */}
        <View style={styles.dailyBox}>
          <Text style={styles.dailyText}>Daily Saving Amount</Text>
          <Text style={styles.dailyText}>$20/day</Text>
        </View>

        {/* Payment Method */}
        <Text style={styles.sectionTitle}>Select Payment Method</Text>

        {/* Horizontal Cards */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.cardRow}
        >
          {cards.map((card) => (
            <View key={card.id} style={styles.card}>
              <Image source={card.img} style={styles.cardImg} />
              <Text style={styles.cardTitle}>{card.title}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Recommended Bank */}
        <View style={styles.bankBox}>
          <Text style={styles.bankSmall}>Recommended bank for you</Text>
          <View style={styles.bankRow}>
            <PiggyBank size={16} color="white" />
            <Text style={styles.bankName}>Bank of Baroda</Text>
          </View>
        </View>

        <Text style={styles.greenText}>
          You can change your payment method anytime from settings.
        </Text>

        {/* Button */}
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Proceed for Payment</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#1a003d",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#473b74",
  },

  headerTitle: {
    color: "white",
    fontSize: 12,
    fontWeight: "700",
  },

  title: {
    color: "#e5e7eb",
    margin: 16,
    fontWeight: "700",
    textAlign: "center",
    fontSize: 20,
  },

  dailyBox: {
    backgroundColor: "#473b74",
    marginHorizontal: 12,
    padding: 12,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  dailyText: {
    color: "white",
    fontSize: 12,
    fontWeight: "700",
  },

  sectionTitle: {
    color: "white",
    marginLeft: 16,
    marginTop: 18,
    marginBottom: 10,
  },

  cardRow: {
    paddingHorizontal: 12,
    gap: 14,
  },

  card: {
    width: width * 0.28,
    alignItems: "center",
    padding: 12,
    borderRadius: 14,
  },

  cardImg: {
    width: 56,
    height: 56,
    borderRadius: 100,
    backgroundColor: "white",
    marginBottom: 6,
    resizeMode: "contain",
  },

  cardTitle: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },

  bankBox: {
    backgroundColor: "#473b74",
    margin: 16,
    borderRadius: 14,
    padding: 12,
  },

  bankSmall: {
    color: "#d1d5db",
    fontSize: 11,
  },

  bankRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 6,
  },

  bankName: {
    color: "white",
    fontSize: 12,
    fontWeight: "700",
  },

  greenText: {
    color: "#4ade80",
    marginHorizontal: 16,
    fontSize: 13,
  },

  button: {
    backgroundColor: "#4b26b4",
    marginHorizontal: 16,
    marginTop: 70,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 12,
  },
});
