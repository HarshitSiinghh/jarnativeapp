import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  ScrollView,
  TextInput,
} from "react-native";
import { Feather, MaterialIcons } from "@expo/vector-icons";

import { Navigation } from "@/store/store";

type CardProps = {
  img: any;
  title: string;
};

const issues: CardProps[] = [
  { img: require("../images/upi.png"), title: "UPI ID" },
  { img: require("../images/wallet.png"), title: "Wallet" },
  { img: require("../images/refund.png"), title: "Refund" },
  { img: require("../images/account.png"), title: "Account" },
  { img: require("../images/refund.png"), title: "Identity Verification" },
  { img: require("../images/account.png"), title: "Other Query" },
];

const ContactUs = () => {
  const { setOpen } = Navigation();
  const [message, setMessage] = useState("");

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chat with us</Text>

        <Pressable onPress={() => setOpen("profile")}>
          <Feather name="x" size={22} color="#9ca3af" />
        </Pressable>
      </View>

      {/* Intro */}
      <View style={styles.intro}>
        <View>
          <View style={styles.hiRow}>
            <Text style={styles.hiText}>Hi</Text>
            {/* FIXED HAND ICON */}
            <MaterialIcons name="pan-tool" size={18} color="#facc15" />
          </View>

          <Text style={styles.subText}>
            Select the issue you need help with
          </Text>
        </View>

        <Image
          source={require("../images/customer.png")}
          style={styles.avatar}
        />
      </View>

      {/* Issues */}
      <ScrollView contentContainerStyle={styles.grid}>
        {issues.map((issue, i) => (
          <Card key={i} {...issue} />
        ))}
      </ScrollView>

      {/* Message */}
      <View style={styles.textAreaWrap}>
        <Text style={styles.label}>Describe your issue</Text>
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Write your issue here..."
          placeholderTextColor="#6b7280"
          multiline
          numberOfLines={4}
          style={styles.textArea}
        />
      </View>

      {/* Button */}
      <View style={styles.footer}>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Submit</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default ContactUs;

/* ================= CARD ================= */

const Card = ({ img, title }: CardProps) => {
  const [checked, setChecked] = useState(false);

  return (
    <Pressable
      onPress={() => setChecked(!checked)}
      style={[
        styles.card,
        checked && {
          borderColor: "#10b981",
          backgroundColor: "rgba(16,185,129,0.15)",
        },
      ]}
    >
      <Image source={img} style={styles.cardImage} />

      <View style={styles.cardRow}>
        <Text style={styles.cardText}>{title}</Text>
        <Feather
          name={checked ? "check-square" : "square"}
          size={18}
          color={checked ? "#10b981" : "#9ca3af"}
        />
      </View>
    </Pressable>
  );
};

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a003d",
  },

  header: {
    padding: 14,
    backgroundColor: "#322361",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },

  intro: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.08)",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  hiRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  hiText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  subText: {
    color: "#d1d5db",
    fontSize: 12,
    marginTop: 4,
    maxWidth: 220,
  },

  avatar: {
    width: 40,
    height: 40,
    resizeMode: "contain",
  },

  grid: {
    padding: 14,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 14,
  },

  card: {
    width: "47%",
    backgroundColor: "rgba(50,35,97,0.4)",
    borderRadius: 14,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#8b5cf6",
  },

  cardImage: {
    width: 48,
    height: 48,
    resizeMode: "contain",
    marginBottom: 8,
  },

  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  cardText: {
    color: "white",
    fontSize: 12,
    fontWeight: "500",
  },

  textAreaWrap: {
    paddingHorizontal: 14,
    marginTop: 6,
  },

  label: {
    color: "#9ca3af",
    fontSize: 12,
    marginBottom: 6,
  },

  textArea: {
    backgroundColor: "rgba(50,35,97,0.5)",
    borderWidth: 1,
    borderColor: "#5b2a91",
    borderRadius: 14,
    padding: 12,
    color: "#e5e7eb",
    fontSize: 13,
    textAlignVertical: "top",
  },

  footer: {
    padding: 14,
    marginBottom: 16,
  },

  button: {
    backgroundColor: "#7c3aed",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 14,
  },
});
