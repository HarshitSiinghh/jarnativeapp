import React from "react";
import { View, Text, StyleSheet, Image, Pressable } from "react-native";

export const Learn = () => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        {/* Left Section */}
        <View style={styles.left}>
          <Text style={styles.title}>Learn in a minute</Text>

          <Text style={styles.desc}>
            Earn exciting rewards every day by completing simple tasks and
            boosting your savings.
          </Text>

          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>Watch</Text>
          </Pressable>
        </View>

        {/* Right Section Image */}
        <View style={styles.right}>
          <Image
            source={require("../../images/gold-coin.png")}
            style={styles.image}
          />
        </View>
      </View>
    </View>
  );
};

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    backgroundColor: "#1a003d",
    marginTop: 12,
  },

  card: {
    backgroundColor: "#2f2360",
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    minHeight: 150,
  },

  left: {
    flex: 1,
    justifyContent: "space-between",
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "white",
  },

  desc: {
    color: "#a78bfa",
    fontSize: 12,
    lineHeight: 16,
    marginVertical: 10,
  },

  button: {
    backgroundColor: "#4b26b4",
    paddingVertical: 8,
    paddingHorizontal: 22,
    borderRadius: 10,
    alignSelf: "flex-start",
  },

  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 13,
  },

  right: {
    marginLeft: 10,
  },

  image: {
    height: 90,
    width: 90,
    resizeMode: "contain",
  },
});
