import * as React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";

type SeparatorProps = {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean; // kept for API compatibility (not used in RN)
  style?: ViewStyle;
};

function Separator({
  orientation = "horizontal",
  decorative = true,
  style,
}: SeparatorProps) {
  return (
    <View
      accessibilityRole={decorative ? undefined : "none"}
      style={[
        styles.base,
        orientation === "horizontal" ? styles.horizontal : styles.vertical,
        style,
      ]}
    />
  );
}

export { Separator };

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  base: {
    backgroundColor: "#E5E7EB", // similar to border color
    flexShrink: 0,
  },
  horizontal: {
    height: 1,
    width: "100%",
  },
  vertical: {
    width: 1,
    height: "100%",
  },
});
