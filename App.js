import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import * as Notifications from 'expo-notifications';
import store from './src/store';
import Navigation from './src/navigation';

export default function App() {

  useEffect(() => {
    Notifications.scheduleNotificationAsync({
      content: {
        title: "Reminder",
        body: "Don't forget to follow up with your customers!",
      },
      trigger: { seconds: 5 },
    });
  }, []);

  return (
    <Provider store={store}>
      <Navigation />
    </Provider>
  );
}