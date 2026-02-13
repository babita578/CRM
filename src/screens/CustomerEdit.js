import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { setSelectedCustomer, updateCustomer } from "../features/customers/reducers";
import Button from "../components/Button";
import CustomerForm from '../features/customers/components/CustomerForm';

export default function CustomersByRegion({ route, navigation }) {
  const { region, name , id} = route.params;
  const customers = useSelector((state) =>
    state.customers.list.filter((c) => c.region === region)
  );
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
       <CustomerForm initial={{name, region}}
        onSubmit={({ name: updatedName }) => {
        dispatch(updateCustomer({ name: updatedName, region,id }));
        }}
        navigation={navigation}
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