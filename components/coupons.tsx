import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  TextInput,
} from "react-native";
import { Feather, MaterialIcons } from "@expo/vector-icons";

export default function RedeemRewards() {
  const [activeTab, setActiveTab] = useState<"redeem" | "coupons">("redeem");

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Rewards Center</Text>
          <Pressable>
            <Text style={styles.close}>✕</Text>
          </Pressable>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          <Pressable
            onPress={() => setActiveTab("redeem")}
            style={[
              styles.tab,
              activeTab === "redeem" && styles.activeTab,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "redeem" && styles.activeTabText,
              ]}
            >
              Redeem
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab("coupons")}
            style={[
              styles.tab,
              activeTab === "coupons" && styles.activeTab,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "coupons" && styles.activeTabText,
              ]}
            >
              Coupons
            </Text>
          </Pressable>
        </View>

        {/* Redeem */}
        {activeTab === "redeem" && (
          <ScrollView style={{ marginTop: 16 }} showsVerticalScrollIndicator={false}>
            <Text style={styles.sectionTitle}>Create Discount Coupon</Text>

            <View style={styles.balanceBox}>
              <Text style={styles.balanceText}>
                Your Points balance is{" "}
                <Text style={{ color: "white", fontWeight: "700" }}>2,000</Text>
              </Text>

              <View style={styles.redeemRow}>
                <TextInput
                  value="2000"
                  editable={false}
                  style={styles.input}
                />

                <Pressable style={styles.primaryBtn}>
                  <Text style={styles.primaryText}>Redeem</Text>
                </Pressable>
              </View>

              <Text style={styles.equalText}>Equals 20 USD</Text>
            </View>

            <View style={{ gap: 12 }}>
              <RewardCard
                icon={<Feather name="shopping-bag" size={18} color="#818cf8" />}
                title='Free product "Dark Study Lamp"'
                points="500"
              />

              <RewardCard
                icon={<Feather name="dollar-sign" size={18} color="#818cf8" />}
                title="5 USD"
                points="1000"
              />

              <RewardCard
                icon={<Feather name="gift" size={18} color="#818cf8" />}
                title="100 USD"
                points="4000"
              />
            </View>
          </ScrollView>
        )}

        {/* Coupons */}
        {activeTab === "coupons" && (
          <ScrollView style={{ marginTop: 16 }} showsVerticalScrollIndicator={false}>
            <Text style={styles.sectionTitle}>Your Available Coupons</Text>

            <CouponCard
              icon={<MaterialIcons name="local-offer" size={18} color="#818cf8" />}
              discount="20% OFF"
              code="SAVE20"
              expiry="Valid until Nov 30, 2025"
            />

            <CouponCard
              icon={<Feather name="credit-card" size={18} color="#818cf8" />}
              discount="$10 Cashback"
              code="WALLET10"
              expiry="Valid until Dec 15, 2025"
            />

            <CouponCard
              icon={<Feather name="gift" size={18} color="#818cf8" />}
              discount="Free Shipping"
              code="FREESHIP"
              expiry="Valid until Jan 1, 2026"
            />
          </ScrollView>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            We reward using <Text style={styles.gameball}>🎮 Gameball</Text>
          </Text>
        </View>
      </View>
    </View>
  );
}

/* ================= Reward Card ================= */

function RewardCard({
  icon,
  title,
  points,
}: {
  icon: React.ReactNode;
  title: string;
  points: string;
}) {
  return (
    <View style={styles.rewardCard}>
      <View style={styles.rewardLeft}>
        <View style={styles.rewardIcon}>{icon}</View>
        <View>
          <Text style={styles.rewardTitle}>{title}</Text>
          <Text style={styles.rewardPoints}>{points} Points</Text>
        </View>
      </View>

      <Pressable style={styles.smallBtn}>
        <Text style={styles.smallBtnText}>Redeem</Text>
      </Pressable>
    </View>
  );
}

/* ================= Coupon Card ================= */

function CouponCard({
  icon,
  discount,
  expiry,
  code,
}: {
  icon: React.ReactNode;
  discount: string;
  expiry: string;
  code: string;
}) {
  return (
    <View style={styles.rewardCard}>
      <View style={styles.rewardLeft}>
        <View style={styles.rewardIcon}>{icon}</View>
        <View>
          <Text style={styles.rewardTitle}>{discount}</Text>
          <Text style={styles.rewardPoints}>{expiry}</Text>
        </View>
      </View>

      <Pressable style={styles.smallBtn}>
        <Text style={styles.smallBtnText}>{code}</Text>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0e0923",
    alignItems: "center",
    justifyContent: "center",
    padding: 14,
  },

  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "rgba(47,35,96,0.95)",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#3b2c6a",
    padding: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#473b74",
    paddingBottom: 10,
  },

  headerTitle: {
    color: "white",
    fontSize: 17,
    fontWeight: "600",
  },

  close: {
    color: "#9ca3af",
    fontSize: 18,
  },

  tabs: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#473b74",
    marginTop: 12,
  },

  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
  },

  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#6366f1",
  },

  tabText: {
    color: "#9ca3af",
    fontSize: 13,
    fontWeight: "500",
  },

  activeTabText: {
    color: "#818cf8",
  },

  sectionTitle: {
    color: "#d1d5db",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 10,
  },

  balanceBox: {
    backgroundColor: "#392d6e",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#4a3c80",
    padding: 14,
    marginBottom: 16,
  },

  balanceText: {
    color: "#d1d5db",
    fontSize: 13,
    marginBottom: 10,
  },

  redeemRow: {
    flexDirection: "row",
    gap: 10,
  },

  input: {
    flex: 1,
    backgroundColor: "#2a1f5c",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#574b8a",
    color: "#e5e7eb",
    textAlign: "center",
    padding: 8,
  },

  primaryBtn: {
    backgroundColor: "#6366f1",
    borderRadius: 10,
    paddingHorizontal: 16,
    justifyContent: "center",
  },

  primaryText: {
    color: "white",
    fontWeight: "700",
  },

  equalText: {
    color: "#9ca3af",
    fontSize: 11,
    marginTop: 8,
    textAlign: "center",
  },

  rewardCard: {
    backgroundColor: "#392d6e",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#4a3c80",
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  rewardLeft: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    flex: 1,
  },

  rewardIcon: {
    backgroundColor: "#2a1f5c",
    padding: 8,
    borderRadius: 10,
  },

  rewardTitle: {
    color: "white",
    fontSize: 13,
    fontWeight: "600",
  },

  rewardPoints: {
    color: "#9ca3af",
    fontSize: 11,
  },

  smallBtn: {
    backgroundColor: "#6366f1",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },

  smallBtnText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },

  footer: {
    marginTop: 16,
    alignItems: "center",
  },

  footerText: {
    color: "#9ca3af",
    fontSize: 11,
  },

  gameball: {
    color: "#818cf8",
    fontWeight: "700",
  },
});
