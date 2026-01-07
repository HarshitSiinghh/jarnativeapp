import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";

export const EarnReward = () => {
  return (
    <View style={styles.section}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.heading}>Earn Rewards</Text>
        <Text style={styles.remaining}>Spinning remaining 5</Text>
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.title}>You played all your Spin</Text>
        <Text style={styles.subtitle}>Today spins: 0/5</Text>
      </View>

      {/* Action */}
      <View style={styles.actionRow}>
        <View style={{ flex: 1 }}>
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>Play & Win More Rewards</Text>
          </Pressable>

          <View style={styles.footerRow}>
            <Text style={styles.yellowText}>
              Unlock your financial freedom
            </Text>
            <Pressable>
              <Text style={styles.link}>Save now</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
};

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  section: {
    backgroundColor: "#1a003d",
    padding: 12,
    marginTop: 8,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  heading: {
    color: "white",
    fontSize: 20,
    fontWeight: "800",
  },

  remaining: {
    color: "#d1d5db",
    fontSize: 12,
  },

  info: {
    marginBottom: 16,
  },

  title: {
    color: "#d8b4fe",
    fontSize: 18,
    fontWeight: "700",
  },

  subtitle: {
    color: "#c084fc",
    marginTop: 4,
    fontSize: 13,
  },

  actionRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  button: {
    backgroundColor: "white",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignSelf: "flex-start",
    marginBottom: 10,
  },

  buttonText: {
    color: "#2e2059",
    fontWeight: "600",
    fontSize: 13,
  },

  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  yellowText: {
    color: "#facc15",
    fontWeight: "600",
    fontSize: 12,
  },

  link: {
    color: "white",
    fontSize: 12,
    textDecorationLine: "underline",
  },
});
