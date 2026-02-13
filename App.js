import React, { useEffect } from "react";
import { Provider } from "react-redux";
import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import store from "./src/store";
import Navigation from "./src/navigation";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

async function setupNotifications() {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "Default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }

  const { status, ios } = await Notifications.requestPermissionsAsync({
    ios: { allowAlert: true, allowBadge: true, allowSound: true },
  });

  const isGranted =
    status === "granted" ||
    (Platform.OS === "ios" &&
      ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL);
  if (!isGranted) {
    return;
  }

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Reminder",
      body: "Don't forget to follow up with your customers!",
    },
    trigger: null,
  });
}

export default function App() {
  useEffect(() => {
    setupNotifications();
  }, []);

  return (
    <Provider store={store}>
      <Navigation />
    </Provider>
  );
}