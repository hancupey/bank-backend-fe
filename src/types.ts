export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

export type PageResponse<T> = {
  total: number;
  records: T[];
};

export type CustomerType = "COMPANY" | "INDIVIDUAL" | "GROUP" | "OVERSEAS";

export type Customer = {
  id: number;
  customerCode: string;
  customerType: CustomerType;
  name: string;
  status: string;
};

