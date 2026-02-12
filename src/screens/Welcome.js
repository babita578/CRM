import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Button from "../components/Button";

export default function Welcome({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CRM App</Text>

      <Button
        text="View Regions"
        onPress={() => navigation.navigate("RegionsList")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 32,
    marginBottom: 20,
    textAlign: "center",
  },
});