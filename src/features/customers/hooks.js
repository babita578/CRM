
import { useSelector } from "react-redux";

export function useCustomers() {
  return useSelector((state) => state.customers.list);
}

export function useCustomerById(id) {
  return useSelector((state) =>
    state.customers.list.find((c) => c.id === id)
  );
}

export function useRegions() {
  return useSelector((state) => state.customers.regions);
}

export function useSelectedCustomer() {
  return useSelector((state) => state.customers.selected);
}