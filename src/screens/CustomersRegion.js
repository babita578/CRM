import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { setSelectedCustomer } from "../features/customers/reducers";
import Button from "../components/Button";

export default function CustomersByRegion({ route, navigation }) {
  const { region } = route.params;
  const customers = useSelector((state) =>
    state.customers.list.filter((c) => c.region === region)
  );
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{region} Customers</Text>

      {customers.map((c) => (
        <TouchableOpacity
          key={c.id}
          onPress={() => {
            dispatch(setSelectedCustomer(c));
            navigation.navigate("CustomerShow");
          }}
        >
          <Text style={styles.customer}>{c.name}</Text>
        </TouchableOpacity>
      ))}

      <Button
        text="Add Customer"
        onPress={() =>
        { console.log('hello', navigation)
          navigation.navigate("CustomerNew", { region })}
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1 },
  title: { fontSize: 24, marginBottom: 12 },
  customer: {
    padding: 12,
    fontSize: 20,
  },
});