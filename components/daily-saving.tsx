import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  Image,
  ScrollView,
} from "react-native";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import { Navigation, Price } from "@/store/store";

const DailySaving = () => {
  const { setOpen } = Navigation();
  const { setPrice, price } = Price();
  const progress = 65;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => setOpen("home")}>
          <Feather name="arrow-left" size={22} color="#9ca3af" />
        </Pressable>

        <Text style={styles.headerTitle}>Daily Saving</Text>

        <Feather name="x" size={22} color="#9ca3af" />
      </View>

      {/* Progress Card */}
      <View style={styles.progressCard}>
        <Image source={require("@/assets/box.webp")} style={styles.circleImg} />
        <View style={{ flex: 1 }}>
          <Text style={styles.grayText}>Reach your Goal</Text>
          <Text style={styles.purpleText}>3x Faster by Saving Daily</Text>
          <Text style={styles.lightGray}>Keep saving to hit your target!</Text>
        </View>
        <Text style={styles.percent}>{progress}%</Text>
      </View>

      {/* Gold Info */}
      <View style={styles.goldInfo}>
        <MaterialIcons name="paid" size={16} color="#facc15" />
        <Text style={styles.goldText}>Your money is saved in 24k gold</Text>
      </View>

      {/* Instruction */}
      <Text style={styles.instruction}>
        Enter the amount you want to save daily
      </Text>

      {/* Input */}
      <TextInput
        keyboardType="numeric"
        value={price?.toString()}
        placeholder="Enter amount"
        placeholderTextColor="#9ca3af"
        style={styles.input}
        onChangeText={(val) => setPrice(Number(val))}
      />

      {/* Quick buttons */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.quickRow}>
          {[20, 50, 100, 200, 500, 1000].map((amt) => (
            <Pressable
              key={amt}
              style={styles.quickBtn}
              onPress={() => setPrice(amt)}
            >
              <Text style={styles.quickText}>₹{amt}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      {/* Setup Button */}
      <Pressable style={styles.setupBtn}>
        <Text style={styles.setupText}>Setup Daily Saving</Text>
      </Pressable>

      {/* Payment icons */}
      <View style={styles.payments}>
        <Image source={require("@/assets/visa.png")} style={styles.payIcon} />
        <Image source={require("@/assets/bhim.png")} style={styles.payIcon} />
        <Image source={require("@/assets/paytm.png")} style={styles.payIcon} />
        <Image
          source={require("@/assets/google-pay.png")}
          style={styles.payIcon}
        />
      </View>
    </ScrollView>
  );
};

export default DailySaving;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a003d",
    paddingTop: 40,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 20,
  },

  headerTitle: {
    color: "white",
    fontWeight: "700",
    fontSize: 14,
    marginLeft: 12,
    flex: 1,
  },

  progressCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#2a045c",
    marginHorizontal: 16,
    padding: 14,
    borderRadius: 18,
  },

  circleImg: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },

  percent: {
    color: "white",
    fontWeight: "700",
  },

  grayText: {
    color: "#d1d5db",
    fontSize: 13,
  },

  purpleText: {
    color: "#a137ed",
    fontWeight: "800",
    fontSize: 15,
  },

  lightGray: {
    color: "#9ca3af",
    fontSize: 11,
    marginTop: 2,
  },

  goldInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#2a045c",
    margin: 16,
    padding: 10,
    borderRadius: 14,
  },

  goldText: {
    color: "#fde68a",
    fontSize: 11,
  },

  instruction: {
    color: "#e5e7eb",
    fontWeight: "600",
    marginHorizontal: 16,
    marginTop: 6,
  },

  input: {
    backgroundColor: "#1a003d",
    borderWidth: 1,
    borderColor: "#4b5563",
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 10,
    padding: 14,
    color: "white",
  },

  quickRow: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 12,
    marginTop: 14,
  },

  quickBtn: {
    backgroundColor: "#7c3aed",
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 16,
  },

  quickText: {
    color: "white",
    fontWeight: "700",
  },

  setupBtn: {
    backgroundColor: "#6d28d9",
    marginHorizontal: 20,
    marginTop: 24,
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
  },

  setupText: {
    color: "white",
    fontWeight: "700",
  },

  payments: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 24,
    marginBottom: 40,
  },

  payIcon: {
    width: 50,
    height: 24,
    resizeMode: "contain",
  },
});
