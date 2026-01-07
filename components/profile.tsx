import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import {
  ArrowLeft,
  EllipsisVertical,
  User,
  X,
} from "lucide-react-native";

import { Navigation, showeditMEnu } from "@/store/store";

import { EditMenu } from "./Profile/edit-menu";
import { ForYouSection } from "./Profile/for-you";
import { GetHelpSection } from "./Profile/get-help";
import { GoldSection } from "./Profile/gold";
import { NomineeSection } from "./Profile/nominee";
import { SettingSection } from "./Profile/setting";
import { VersionSection } from "./Profile/version";

const Profile = () => {
  const { setOpen } = Navigation();
  const { showEditMenu, menu } = showeditMEnu();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.topBar}>
        <Pressable onPress={() => setOpen("home")}>
          <ArrowLeft size={24} color="#9CA3AF" />
        </Pressable>

        <Pressable onPress={() => showEditMenu(!menu)}>
          {menu ? (
            <X size={24} color="#9CA3AF" />
          ) : (
            <EllipsisVertical size={24} color="#9CA3AF" />
          )}
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* User Info */}
        <View style={styles.userRow}>
          <Pressable
            style={styles.avatar}
            onPress={() => setOpen("userProfile")}
          >
            <User size={26} color="#9CA3AF" />
          </Pressable>

          <View>
            <Text style={styles.username}>Username</Text>
            <Text style={styles.phone}>90940950945</Text>
          </View>
        </View>

        {/* Sections */}
        <NomineeSection />
        <ForYouSection />
        <GoldSection />
        <GetHelpSection />
        <SettingSection />
        <VersionSection />
      </ScrollView>

      {/* Bottom Edit Menu */}
      {menu && <EditMenu />}
    </View>
  );
};

export default Profile;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a003d",
    padding: 12,
  },

  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  userRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },

  avatar: {
    height: 56,
    width: 56,
    borderRadius: 28,
    backgroundColor: "#322361",
    justifyContent: "center",
    alignItems: "center",
  },

  username: {
    color: "#9a91b9",
    fontWeight: "700",
    fontSize: 18,
  },

  phone: {
    color: "#9CA3AF",
    fontSize: 14,
  },
});
