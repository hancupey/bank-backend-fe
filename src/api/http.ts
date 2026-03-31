import axios from "axios";

// 可在构建时通过 VITE_API_BASE_URL 配置
const apiBaseUrl = (import.meta as any).env?.VITE_API_BASE_URL || "http://localhost:8080";

export const http = axios.create({
  baseURL: apiBaseUrl,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

