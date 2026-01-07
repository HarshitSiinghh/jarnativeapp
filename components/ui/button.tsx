import * as React from "react";
import { 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ViewStyle, 
  TextStyle, 
  ActivityIndicator 
} from "react-native";
import { cva, type VariantProps } from "class-variance-authority";

// Define the styles using React Native's StyleSheet
const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
    gap: 8,
  },
  // Variant Backgrounds
  defaultBg: { backgroundColor: "#18181b" },
  destructiveBg: { backgroundColor: "#ef4444" },
  outlineBg: { backgroundColor: "transparent", borderWidth: 1, borderColor: "#e4e4e7" },
  secondaryBg: { backgroundColor: "#f4f4f5" },
  ghostBg: { backgroundColor: "transparent" },
  
  // Text Styles
  baseText: { fontSize: 14, fontWeight: "500" },
  defaultText: { color: "#ffffff" },
  destructiveText: { color: "#ffffff" },
  outlineText: { color: "#18181b" },
  secondaryText: { color: "#18181b" },
  ghostText: { color: "#18181b" },
  linkText: { color: "#18181b", textDecorationLine: "underline" },

  // Sizes
  sizeDefault: { height: 40, paddingHorizontal: 16 },
  sizeSm: { height: 32, paddingHorizontal: 12 },
  sizeIcon: { height: 40, width: 40 },
});

// CVA logic to manage class-like selection
const buttonVariants = cva("", {
  variants: {
    variant: {
      default: "default",
      destructive: "destructive",
      outline: "outline",
      secondary: "secondary",
      ghost: "ghost",
      link: "link",
    },
    size: {
      default: "default",
      sm: "sm",
      icon: "icon",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

interface ButtonProps extends VariantProps<typeof buttonVariants> {
  onPress?: () => void;
  children?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
  loading?: boolean;
}

function Button({
  variant,
  size,
  children,
  onPress,
  style,
  textStyle,
  disabled,
  loading,
  ...props
}: ButtonProps) {
  
  // Resolve styles based on variants
  const containerStyles = [
    styles.base,
    variant === "default" && styles.defaultBg,
    variant === "destructive" && styles.destructiveBg,
    variant === "outline" && styles.outlineBg,
    variant === "secondary" && styles.secondaryBg,
    variant === "ghost" && styles.ghostBg,
    size === "default" && styles.sizeDefault,
    size === "sm" && styles.sizeSm,
    size === "icon" && styles.sizeIcon,
    disabled && { opacity: 0.5 },
    style,
  ];

  const contentTextStyle = [
    styles.baseText,
    variant === "default" && styles.defaultText,
    variant === "destructive" && styles.destructiveText,
    variant === "outline" && styles.outlineText,
    variant === "secondary" && styles.secondaryText,
    variant === "ghost" && styles.ghostText,
    variant === "link" && styles.linkText,
    textStyle,
  ];

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      disabled={disabled || loading}
      style={containerStyles}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === "default" ? "#fff" : "#000"} />
      ) : typeof children === "string" ? (
        <Text style={contentTextStyle}>{children}</Text>
      ) : (
        children
      )}
    </TouchableOpacity>
  );
}

export { Button, buttonVariants };