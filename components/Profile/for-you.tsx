import React from "react";
import { View, Text, StyleSheet, Image, Pressable } from "react-native";

export const ForYouSection = () => {
  const items = [
    { img: require("../../images/box.webp"), title: "Daily Savings" },
    { img: require("../../images/instant-saving.png"), title: "Instant Savings" },
    { img: require("../../images/spins.png"), title: "Spins" },
    { img: require("../../images/box.webp"), title: "Rewards" },
  ];

  return (
    <View style={styles.container}>
      {items.map((item, index) => (
        <Pressable key={index} style={styles.item}>
          <Image source={item.img} style={styles.image} />
          <Text style={styles.title}>{item.title}</Text>
        </Pressable>
      ))}
    </View>
  );
};

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 14,
    backgroundColor: "#2f2360",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 18,
    marginHorizontal: 16,
  },

  item: {
    alignItems: "center",
    justifyContent: "center",
  },

  image: {
    width: 48,
    height: 48,
    marginBottom: 6,
    resizeMode: "contain",
  },

  title: {
    color: "#d1d5db",
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
  },
});
