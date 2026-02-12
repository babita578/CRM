import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [],
  regions: ["North", "South", "East", "West"],
  selected: null
};

const customerSlice = createSlice({
  name: "customers",
  initialState,
  reducers: {
    addCustomer: (state, action) => {
    state.list.push({
        id: Date.now().toString(),
        ...action.payload,
    });
    },
        updateCustomer: (state, action) => {
      const idx = state.list.findIndex(c => c.id === action.payload.id);
      if (idx !== -1) state.list[idx] = action.payload;
    },
    setSelectedCustomer: (state, action) => {
      state.selected = action.payload;
    },
    setCustomers: (state, action) => {
      state.list = action.payload;
    }
  }
});

export const { addCustomer, updateCustomer, setSelectedCustomer, setCustomers } =
  customerSlice.actions;

export default customerSlice.reducer;