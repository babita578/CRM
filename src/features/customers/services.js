import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "crm_customers";

export async function saveToStorage(customers) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
  } catch (err) {
    console.log("Save error:", err);
  }
}

export async function loadFromStorage() {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.log("Load error:", err);
    return [];
  }
}

export async function clearStorage() {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.log("Clear error:", err);
  }
}