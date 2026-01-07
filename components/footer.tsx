import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";

const Footer = () => {
  return (
    <View style={styles.container}>
      {/* Top Sections */}
      <View style={styles.section}>
        {/* About */}
        <View style={styles.block}>
          <Text style={styles.logo}>Jar</Text>
          <Text style={styles.desc}>
            Start your journey toward financial freedom by saving in 24K gold.
            Easy, secure, and rewarding.
          </Text>
        </View>

        {/* Quick Links */}
        <View style={styles.block}>
          <Text style={styles.heading}>Quick Links</Text>
          {["Home", "Rewards", "Learn", "Support"].map((item) => (
            <Pressable key={item}>
              <Text style={styles.link}>{item}</Text>
            </Pressable>
          ))}
        </View>

        {/* Legal */}
        <View style={styles.block}>
          <Text style={styles.heading}>Legal</Text>
          {["Privacy Policy", "Terms of Service", "Security"].map((item) => (
            <Pressable key={item}>
              <Text style={styles.link}>{item}</Text>
            </Pressable>
          ))}
        </View>

        {/* Social */}
        <View style={styles.block}>
          <Text style={styles.heading}>Follow Us</Text>
          <View style={styles.socialRow}>
            <Feather name="facebook" size={20} color="#d1d5db" />
            <Feather name="instagram" size={20} color="#d1d5db" />
            <Feather name="twitter" size={20} color="#d1d5db" />
            <Feather name="youtube" size={20} color="#d1d5db" />
          </View>
        </View>
      </View>

      {/* Separator */}
      <View style={styles.separator} />

      {/* Bottom */}
      <Text style={styles.copy}>
        © {new Date().getFullYear()} Jar. All rights reserved.
      </Text>
    </View>
  );
};

export default Footer;


const styles = StyleSheet.create({
  container: {
    backgroundColor: "#2f2360",
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 20,
    marginTop: 30,
  },

  section: {
    gap: 24,
  },

  block: {
    gap: 8,
  },

  logo: {
    fontSize: 20,
    fontWeight: "700",
    color: "white",
  },

  desc: {
    fontSize: 13,
    color: "#9ca3af",
    lineHeight: 18,
  },

  heading: {
    fontSize: 16,
    fontWeight: "600",
    color: "white",
    marginBottom: 4,
  },

  link: {
    fontSize: 13,
    color: "#d1d5db",
    paddingVertical: 2,
  },

  socialRow: {
    flexDirection: "row",
    gap: 16,
    marginTop: 6,
  },

  separator: {
    height: 1,
    backgroundColor: "#4b5563",
    marginVertical: 20,
    opacity: 0.6,
  },

  copy: {
    textAlign: "center",
    fontSize: 12,
    color: "#9ca3af",
  },
});
