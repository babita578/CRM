import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useSelector } from "react-redux";

export default function RegionsList({ navigation }) {
  const regions = useSelector((state) => state.customers.regions);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Regions</Text>

      {regions.map((r) => (
        <TouchableOpacity
          key={r}
          onPress={() => navigation.navigate("CustomersByRegion", { region: r })}
        >
          <Text style={styles.region}>{r}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 24, marginBottom: 12 },
  region: { padding: 12, fontSize: 20 },
});