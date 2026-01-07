import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";

import Header from "./Header";
// import AutoInvestCard from "./auto-invest";
// import RedeemRewards from "./coupons";

 import AutoInvestCard from "./auto-invest";

import { About } from "./home/about";
import { HeroSection } from "./home/hero-section";
import { Learn } from "./home/learn";
import { Plan } from "./home/plan";
import { Referral } from "./home/referral";
import { EarnReward } from "./home/reward";
import { StartSaving } from "./home/saving";
import SavingsSteps from "./how-to-use";

const Home = () => {
  return (
    <View style={styles.container}>
      <Header />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <HeroSection />

        <View style={styles.row}>
          <EarnReward />
          <Learn />
        </View>

        <Plan />
        <About />
        <SavingsSteps />

        <View style={styles.row}>
          <Referral />
          <StartSaving />
        </View>

        <AutoInvestCard />

        {/* <RedeemRewards /> */}
      </ScrollView>
    </View>
  );
};

export default Home;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a003d",
  },

  scroll: {
    paddingTop: 70, // space for fixed Header
    paddingBottom: 40,
    gap: 16,
  },

  row: {
    gap: 16,
  },
});
