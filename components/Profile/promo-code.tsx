import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  Alert,
} from "react-native";
import { Feather } from "@expo/vector-icons";

import { PromoModal, Navigation } from "@/store/store";

export const PromoCode = () => {
  const { setSetting } = PromoModal();
  const { setOpen } = Navigation();
  const [promo, setPromo] = useState("");

  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        {/* Close Button */}
        <Pressable
          onPress={() => {
            setSetting(null);
            setOpen("profile");
          }}
          style={styles.closeBtn}
        >
          <Feather name="x" size={20} color="#d1d5db" />
        </Pressable>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Enter Your Promo Code</Text>
          <Text style={styles.subtitle}>
            Apply your promo code to unlock exclusive rewards or discounts.
          </Text>
        </View>

        {/* Input */}
        <View style={styles.inputWrap}>
          <Text style={styles.label}>Promo Code</Text>
          <TextInput
            value={promo}
            onChangeText={setPromo}
            placeholder="e.g. SAVE50"
            placeholderTextColor="#9ca3af"
            style={styles.input}
          />
        </View>

        {/* Buttons */}
        <View style={styles.actions}>
          <Pressable
            style={[styles.button, styles.primaryBtn]}
            onPress={() => Alert.alert("Promo applied!", promo || "Code applied")}
          >
            <Text style={styles.primaryText}>Apply Code</Text>
          </Pressable>

          <Pressable
            style={[styles.button, styles.secondaryBtn]}
            onPress={() => {
              setSetting(null);
              setOpen("profile");
            }}
          >
            <Text style={styles.secondaryText}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    zIndex: 100,
  },

  card: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#140034",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(147,51,234,0.3)",
    padding: 22,
  },

  closeBtn: {
    position: "absolute",
    top: 14,
    right: 14,
    padding: 4,
  },

  header: {
    marginBottom: 20,
    alignItems: "center",
  },

  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "white",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 13,
    color: "#9ca3af",
    textAlign: "center",
    lineHeight: 18,
  },

  inputWrap: {
    marginBottom: 22,
  },

  label: {
    fontSize: 13,
    color: "#d1d5db",
    marginBottom: 8,
  },

  input: {
    backgroundColor: "rgba(42,0,88,0.6)",
    borderWidth: 1,
    borderColor: "rgba(126,34,206,0.4)",
    borderRadius: 10,
    padding: 12,
    color: "white",
    fontSize: 14,
  },

  actions: {
    flexDirection: "row",
    gap: 12,
  },

  button: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  primaryBtn: {
    backgroundColor: "#6d28d9",
  },

  secondaryBtn: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },

  primaryText: {
    color: "white",
    fontWeight: "600",
    fontSize: 14,
  },

  secondaryText: {
    color: "#d1d5db",
    fontWeight: "500",
    fontSize: 14,
  },
});
