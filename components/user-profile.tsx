import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
} from "react-native";
import { User, MoveLeft } from "lucide-react-native";
import { Navigation } from "@/store/store";

const UserProfile = () => {
  const { setOpen } = Navigation();

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.form}>
          {/* Header */}
          <View style={styles.header}>
            <Pressable
              style={styles.backBtn}
              onPress={() => setOpen("profile")}
            >
              <MoveLeft size={22} color="#d1d5db" />
            </Pressable>

            <Text style={styles.headerTitle}>Profile Settings</Text>
          </View>

          {/* Profile Picture */}
          <View style={styles.profileBox}>
            <View style={styles.avatar}>
              <User size={42} color="#facc15" />
            </View>
            <Text style={styles.name}>John Doe</Text>
            <Text style={styles.email}>john@example.com</Text>
          </View>

          {/* Inputs */}
          <Input label="Full Name" defaultValue="John Doe" />
          <Input label="Email Address" defaultValue="john@example.com" />
          <Input label="Phone Number" defaultValue="9876543210" />
          <Input label="Change Password" secureTextEntry />

          {/* Button */}
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>Save Changes</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
};

export default UserProfile;

/* ================= INPUT COMPONENT ================= */

const Input = ({ label, ...props }: any) => {
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...props}
        placeholderTextColor="#6b7280"
        style={styles.input}
      />
    </View>
  );
};

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#1a003d",
  },

  container: {
    minHeight: "100%",
    justifyContent: "center",
    padding: 16,
  },

  form: {
    backgroundColor: "rgba(42,29,97,0.4)",
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(168,85,247,0.3)",
  },

  header: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },

  backBtn: {
    position: "absolute",
    left: 0,
  },

  headerTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "300",
  },

  profileBox: {
    alignItems: "center",
    marginBottom: 30,
  },

  avatar: {
    height: 96,
    width: 96,
    borderRadius: 100,
    backgroundColor: "rgba(42,29,97,0.6)",
    borderWidth: 1,
    borderColor: "rgba(168,85,247,0.3)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  name: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },

  email: {
    color: "#9ca3af",
    fontSize: 13,
  },

  inputGroup: {
    marginBottom: 22,
  },

  label: {
    color: "#9ca3af",
    fontSize: 12,
    marginBottom: 6,
  },

  input: {
    borderBottomWidth: 1,
    borderBottomColor: "#4b5563",
    paddingVertical: 8,
    color: "white",
    fontSize: 15,
  },

  button: {
    backgroundColor: "#4b26b4",
    marginTop: 10,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 15,
  },
});
/* ================= END OF FILE ================= */