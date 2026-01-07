import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
  Platform,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { Picker } from "@react-native-picker/picker";

import { Navigation, PromoModal } from "@/store/store";

export const NomineeForm = () => {
  const { setOpen } = Navigation();
  const { setSetting } = PromoModal();

  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [relationship, setRelationship] = useState("");
  const [phone, setPhone] = useState("");
  const [documentType, setDocumentType] = useState("");
  const [file, setFile] = useState<any>(null);

  const pickDocument = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      quality: 1,
    });

    if (!result.canceled) {
      setFile(result.assets[0]);
    }
  };

  const handleSubmit = () => {
    // same logic place as form submit
    console.log({
      fullName,
      dob,
      relationship,
      phone,
      documentType,
      file,
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.wrapper}>
      <View style={styles.form}>
        {/* ========== Header ========== */}
        <View style={styles.header}>
          <Pressable
            style={styles.back}
            onPress={() => {
              setOpen("profile");
              setSetting(null);
            }}
          >
            <Feather name="arrow-left" size={22} color="white" />
          </Pressable>

          <Text style={styles.heading}>Add a Nominee</Text>
        </View>

        {/* ========== Full Name ========== */}
        <View style={styles.field}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter full name"
            placeholderTextColor="#9CA3AF"
            style={styles.input}
          />
        </View>

        {/* ========== DOB ========== */}
        <View style={styles.field}>
          <Text style={styles.label}>Date of Birth</Text>
          <TextInput
            value={dob}
            onChangeText={setDob}
            placeholder="YYYY-MM-DD"
            placeholderTextColor="#9CA3AF"
            style={styles.input}
          />
        </View>

        {/* ========== Relationship ========== */}
        <View style={styles.field}>
          <Text style={styles.label}>Relationship Type</Text>
          <View style={styles.pickerBox}>
            <Picker
              selectedValue={relationship}
              onValueChange={(v) => setRelationship(v)}
              dropdownIconColor="#9CA3AF"
              style={styles.picker}
            >
              <Picker.Item label="Select Relation Type" value="" />
              <Picker.Item label="Father" value="father" />
              <Picker.Item label="Mother" value="mother" />
              <Picker.Item label="Wife" value="wife" />
              <Picker.Item label="Son" value="son" />
              <Picker.Item label="Daughter" value="daughter" />
            </Picker>
          </View>
        </View>

        {/* ========== Phone ========== */}
        <View style={styles.field}>
          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="Enter phone number"
            placeholderTextColor="#9CA3AF"
            keyboardType="phone-pad"
            style={styles.input}
          />
        </View>

        {/* ========== Document Type ========== */}
        <View style={styles.field}>
          <Text style={styles.label}>Document Type</Text>
          <View style={styles.pickerBox}>
            <Picker
              selectedValue={documentType}
              onValueChange={(v) => setDocumentType(v)}
              dropdownIconColor="#9CA3AF"
              style={styles.picker}
            >
              <Picker.Item label="Select Document Type" value="" />
              <Picker.Item label="Aadhar Card" value="aadhar" />
              <Picker.Item label="PAN Card" value="pan" />
              <Picker.Item label="Passport" value="passport" />
              <Picker.Item label="Voter ID" value="voter" />
              <Picker.Item label="Driving License" value="license" />
            </Picker>
          </View>
        </View>

        {/* ========== Upload ========== */}
        <View style={styles.field}>
          <Text style={styles.label}>Upload Document</Text>

          <Pressable style={styles.uploadBtn} onPress={pickDocument}>
            <Feather name="upload" size={18} color="#6366F1" />
            <Text style={styles.uploadText}>
              {file ? "File Selected" : "Select File"}
            </Text>
          </Pressable>
        </View>

        {/* ========== Submit ========== */}
        <Pressable style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitText}>Submit</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  wrapper: {
    flexGrow: 1,
    backgroundColor: "#1a003d",
    justifyContent: "center",
    padding: 16,
  },

  form: {
    backgroundColor: "#2f2360",
    borderRadius: 18,
    padding: 20,
  },

  header: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  back: {
    position: "absolute",
    left: 0,
  },

  heading: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },

  field: {
    marginBottom: 14,
  },

  label: {
    color: "white",
    fontSize: 13,
    marginBottom: 6,
    fontWeight: "500",
  },

  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === "ios" ? 12 : 8,
    color: "white",
  },

  pickerBox: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    overflow: "hidden",
  },

  picker: {
    color: "white",
  },

  uploadBtn: {
    flexDirection: "row",
    gap: 8,
    borderWidth: 1,
    borderColor: "#6366F1",
    borderRadius: 10,
    paddingVertical: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  uploadText: {
    color: "#6366F1",
    fontWeight: "600",
  },

  submitBtn: {
    backgroundColor: "#4f46e5",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  submitText: {
    color: "white",
    fontSize: 15,
    fontWeight: "700",
  },
});
