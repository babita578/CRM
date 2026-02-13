import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import Button from "../components/Button";

export default function CustomerShow({ navigation }) {
  const customer = useSelector((state) => state.customers.selected);

  if (!customer) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{customer.name}</Text>
      <Text style={styles.region}>Region: {customer.region}</Text>

      <Button
        text="Edit Customer"
        onPress={() =>
          navigation.navigate("CustomerEdit", { id: customer.id, name: customer.name , region: customer.region })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  name: { fontSize: 24, marginBottom: 10 },
  region: { fontSize: 18 },
});