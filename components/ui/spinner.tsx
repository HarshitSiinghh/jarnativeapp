import * as React from "react";
import { ActivityIndicator, ViewStyle } from "react-native";

type SpinnerProps = {
  size?: "small" | "large" | number;
  color?: string;
  style?: ViewStyle;
};

function Spinner({
  size = "small",
  color = "#4F46E5",
  style,
}: SpinnerProps) {
  return <ActivityIndicator size={size} color={color} style={style} />;
}

export { Spinner };
