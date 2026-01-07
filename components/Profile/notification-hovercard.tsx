import React, { useState } from "react";
import { View, Text, StyleSheet, Switch } from "react-native";

type Props = {
  visible?: boolean;
};

export const NotificationHoverCard = ({ visible = true }: Props) => {
  const [enabled, setEnabled] = useState(false);

  if (!visible) return null;

  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.textWrap}>
            <Text style={styles.title}>Gold Price Alert</Text>
            <Text style={styles.desc}>
              Get notified when gold price changes.
            </Text>
          </View>

          {/* Toggle */}
          <Switch
            value={enabled}
            onValueChange={setEnabled}
            trackColor={{ false: "#4b5563", true: "#2563eb" }}
            thumbColor={enabled ? "#ffffff" : "#f4f4f5"}
          />
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    right: 16,
    bottom: 120,
    zIndex: 50,
  },

  card: {
    width: 280,
    backgroundColor: "rgba(42,0,109,0.9)",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(192,132,252,0.3)",
    padding: 14,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  textWrap: {
    flex: 1,
    paddingRight: 10,
  },

  title: {
    color: "#facc15",
    fontSize: 15,
    fontWeight: "600",
  },

  desc: {
    color: "#d1d5db",
    fontSize: 12,
    marginTop: 4,
    lineHeight: 16,
  },
});
