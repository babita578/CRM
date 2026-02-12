import { takeEvery, put, call, select } from "redux-saga/effects";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  addCustomer,
  updateCustomer,
  setCustomers,
} from "../reducers";

const STORAGE_KEY = "crm_customers";

function* loadCustomers() {
  try {
    const stored = yield AsyncStorage.getItem(STORAGE_KEY);
    if (stored) {
      yield put(setCustomers(JSON.parse(stored)));
    }
  } catch (err) {
    console.log("Load error:", err);
  }
}

function* saveCustomers() {
  const customers = yield select((state) => state.customers.list);
  try {
    yield AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
  } catch (err) {
    console.log("Save error:", err);
  }
}

export default function* customerSagas() {
  yield loadCustomers();
  yield takeEvery(addCustomer.type, saveCustomers);
  yield takeEvery(updateCustomer.type, saveCustomers);
}