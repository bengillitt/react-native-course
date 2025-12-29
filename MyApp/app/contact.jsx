import { View, Text, StyleSheet } from "react-native";
import React from "react";

import { ThemedText } from "@/components/themed-text";

const explore = (props) => {
  return (
    <View style={styles.container}>
      <ThemedText style={styles.text}>Contact</ThemedText>
      <ThemedText style={styles.paragraph}>
        email: bengillitt@proton.me
      </ThemedText>
    </View>
  );
};

export default explore;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
  },
  text: {
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
    paddingTop: 100,
    padding: 10,
  },
  paragraph: {
    fontSize: 21,
    textAlign: "center",
  },
});
