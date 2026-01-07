import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";

import { Navigation, Sidebar, PromoModal } from "@/store/store";
import type { View as ViewType } from "@/store/store";

const BottomNav = () => {
  const { open, setOpen } = Navigation();
  const { setSidebarOpen } = Sidebar();
  const { setSetting } = PromoModal();

  const handleChange = (prop: ViewType) => {
    setOpen(prop);
    setSidebarOpen(false);
    setSetting(null);
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={() => handleChange("home")}>
        <Feather
          name="home"
          size={24}
          color={open === "home" ? "#ffffff" : "#9ca3af"}
        />
      </Pressable>

      <Pressable onPress={() => handleChange("DailySaving")}>
        <Feather
          name="gift"
          size={24}
          color={open === "DailySaving" ? "#ffffff" : "#9ca3af"}
        />
      </Pressable>

      <Pressable onPress={() => handleChange("transaction")}>
        <Feather
          name="edit"
          size={24}
          color={open === "transaction" ? "#ffffff" : "#9ca3af"}
        />
      </Pressable>

      <Pressable onPress={() => handleChange("setting")}>
        <Feather
          name="settings"
          size={24}
          color={open === "setting" ? "#ffffff" : "#9ca3af"}
        />
      </Pressable>
    </View>
  );
};

export default BottomNav;
const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 64,
    backgroundColor: "#1a003d",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingBottom: 6,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.08)",
  },
});
