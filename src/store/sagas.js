import { all } from "redux-saga/effects";
import customerSagas from "../features/customers/sagas";

export default function* rootSaga() {
  yield all([customerSagas()]);
}