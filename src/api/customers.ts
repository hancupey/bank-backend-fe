import { http } from "./http";
import type { ApiResponse, Customer, CustomerType, PageResponse } from "../types";

export async function listCustomers(params: {
  type?: CustomerType;
  name?: string;
  page?: number;
  size?: number;
}) {
  const { type, name, page = 0, size = 10 } = params;
  const res = await http.get<ApiResponse<PageResponse<Customer>>>(`/api/customers`, {
    params: {
      type,
      name,
      page,
      size,
    },
  });
  return res.data;
}

export async function getCustomer(id: number) {
  const res = await http.get<ApiResponse<Customer>>(`/api/customers/${id}`);
  return res.data;
}

export async function createCustomer(payload: Partial<Customer>) {
  const res = await http.post<ApiResponse<Customer>>(`/api/customers`, payload);
  return res.data;
}

export async function updateCustomer(id: number, payload: Partial<Customer>) {
  const res = await http.put<ApiResponse<Customer>>(`/api/customers/${id}`, payload);
  return res.data;
}

export async function deleteCustomer(id: number) {
  const res = await http.delete<ApiResponse<void>>(`/api/customers/${id}`);
  return res.data;
}

