import { combineReducers } from "redux";
import customerReducer from "../features/customers/reducers";

export default combineReducers({
  customers: customerReducer,
});