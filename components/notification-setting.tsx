import { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { ChevronRight } from "lucide-react-native";
import { Navigation, PromoModel } from "@/store/store";

export const NotificationSetting = () => {
  const [enabled, setEnabled] = useState(false);
  const { setOpen } = Navigation();
  const { setSetting } = PromoModel();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Settings</Text>

        <Pressable
          onPress={() => {
            setOpen("profile");
            setSetting(null);
          }}
        >
          <ChevronRight size={22} color="#9CA3AF" />
        </Pressable>
      </View>

      {/* Card */}
      <View style={styles.card}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Gold Price Alert</Text>
          <Text style={styles.desc}>
            Get notified when gold price changes.
          </Text>
        </View>

        {/* Toggle */}
        <Pressable
          onPress={() => setEnabled(!enabled)}
          style={[
            styles.switch,
            { backgroundColor: enabled ? "#facc15" : "#4b5563" },
          ]}
        >
          <View
            style={[
              styles.knob,
              { transform: [{ translateX: enabled ? 20 : 2 }] },
            ]}
          />
        </Pressable>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a003d",
    padding: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  headerText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "rgba(42,0,109,0.5)",
    borderRadius: 14,
    padding: 16,
  },

  title: {
    color: "#facc15",
    fontSize: 16,
    fontWeight: "500",
  },

  desc: {
    color: "#9ca3af",
    fontSize: 13,
    marginTop: 4,
  },

  switch: {
    width: 44,
    height: 24,
    borderRadius: 999,
    justifyContent: "center",
  },

  knob: {
    width: 20,
    height: 20,
    backgroundColor: "white",
    borderRadius: 999,
  },
});
