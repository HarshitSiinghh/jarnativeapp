import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";

import { Carousel } from "../ui/carousel";
import { PromoModal, Navigation } from "@/store/store";
import type { ModalType } from "@/store/store";

type SettingCardItem = {
  id: number;
  title: string;
  time: string;
  icon: keyof typeof Feather.glyphMap;
  trigger: ModalType;
};

export const NomineeSection = () => {
  const { setSetting } = PromoModal();
  const { setOpen } = Navigation();

  const cards: SettingCardItem[] = [
    {
      id: 1,
      title: "Add a nominee to your account",
      time: "Safeguard your saving for the future",
      icon: "user",
      trigger: "Add a Nominee",
    },
    {
      id: 2,
      title: "Get verified",
      time: "Complete your KYC to unlock more features",
      icon: "shield",
      trigger: null,
    },
  ];

  const handleClick = (trigger: ModalType) => {
    if (trigger !== null) {
      setSetting(trigger);
      setOpen(null);
    } else {
      setOpen("profile");
    }
  };

  return (
    <View style={styles.wrapper}>
      <Carousel
        data={cards}
        height={120}
        renderItem={(item) => (
          <Pressable
            style={styles.card}
            onPress={() => handleClick(item.trigger)}
          >
            <View style={styles.iconWrap}>
              <Feather name={item.icon} size={26} color="white" />
            </View>

            <View style={styles.textWrap}>
              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
};

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 12,
    borderRadius: 14,
    overflow: "hidden",
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2f2360",
    borderRadius: 14,
    marginHorizontal: 8,
    padding: 14,
  },

  iconWrap: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  textWrap: {
    flex: 1,
  },

  title: {
    color: "#4ade80",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 4,
  },

  time: {
    color: "#e5e7eb",
    fontSize: 12,
  },
});
