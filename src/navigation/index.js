import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Welcome from '../screens/Welcome';
import RegionsList from '../screens/RegionsList';
import CustomersByRegion from '../screens/CustomersRegion';
import CustomerShow from '../screens/CustomerShow';
import CustomerNew from '../screens/CustomerNew';
import CustomerEdit from '../screens/CustomerEdit';

const Stack = createNativeStackNavigator();

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Welcome" component={Welcome} />
        <Stack.Screen name="RegionsList" component={RegionsList} />
        <Stack.Screen name="CustomersByRegion" component={CustomersByRegion} />
        <Stack.Screen name="CustomerShow" component={CustomerShow} />
        <Stack.Screen name="CustomerNew" component={CustomerNew} />
        <Stack.Screen name="CustomerEdit" component={CustomerEdit} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}