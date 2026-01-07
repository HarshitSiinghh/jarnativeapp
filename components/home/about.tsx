import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { Carousel } from "../ui/carousel";

type Card = {
  id: number;
  img: any;
  title: string;
  time: string;
};

export const About = () => {
  const cards: Card[] = [
    {
      id: 1,
      img: require("../../images/family-image.jpg"),
      title: "I saved daily and bought 24K gold",
      time: "12 days ago",
    },
    {
      id: 2,
      img: require("../../images/car.webp"),
      title: "Invested every month now I own a car!",
      time: "1 month ago",
    },
    {
      id: 3,
      img: require("../../images/saving.webp"),
      title: "Started saving ₹100 daily — small steps matter!",
      time: "3 weeks ago",
    },
    {
      id: 4,
      img: require("../../images/car.webp"),
      title: "Started saving ₹100 daily — small steps matter!",
      time: "3 weeks ago",
    },
    {
      id: 5,
      img: require("../../images/car.webp"),
      title: "Started saving ₹100 daily — small steps matter!",
      time: "3 weeks ago",
    },
    {
      id: 6,
      img: require("../../images/saving.webp"),
      title: "Started saving ₹100 daily — small steps matter!",
      time: "3 weeks ago",
    },
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.heading}>
        User <Text style={styles.bold}>Success Stories</Text>
      </Text>

      <Carousel
        data={cards}
        loop
        height={260}
        renderItem={(item) => (
          <View style={styles.card}>
            <View style={styles.imageWrap}>
              <Image source={item.img} style={styles.image} />
            </View>

            <View style={styles.content}>
              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    padding: 16,
    backgroundColor: "#0F0B1E",
  },
  heading: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
  },
  bold: {
    color: "white",
  },
  card: {
    width: 200,
    marginHorizontal: 6,
    backgroundColor: "#2f2360",
    borderRadius: 14,
    overflow: "hidden",
  },
  imageWrap: {
    width: "100%",
    height: 110,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  content: {
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  title: {
    color: "white",
    fontSize: 13,
    fontWeight: "600",
    lineHeight: 18,
  },
  time: {
    color: "#9CA3AF",
    fontSize: 11,
    marginTop: 4,
  },
});
