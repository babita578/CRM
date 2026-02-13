import React, { useState } from "react";
import { View, StyleSheet, Text } from "react-native";
import Button from "../../../components/Button";
import Input from "../../../components/Input";

export default function CustomerForm({ initial, onSubmit, navigation }) {
  const [name, setName] = useState(initial?.name || "");
  const [region, setRegion] = useState(initial?.region || "");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {initial ? "Edit Customer" : "New Customer"}
      </Text>

      <Input
        value={name}
        onChange={setName}
        placeholder="Customer Name"
      />

      <Button
        text="Save Customer"
        onPress={() => {onSubmit({ name }) 

       if(initial) {
        navigation.navigate("CustomersByRegion", {region: initial.region})
       } else navigation.goBack()} }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, marginBottom: 14, fontWeight: "600" },
});