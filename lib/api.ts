import axios from "axios";
import { getToken, getUserId } from "./auth";
import type {
  AuthResponse,
  OrderHistoryItem,
  Plan,
  Subscription,
  TierProgress,
  OrderResponse,
} from "@/types";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const register = (name: string, email: string, password: string) =>
  api.post<AuthResponse>("/auth/register", { name, email, password });

export const login = (email: string, password: string) =>
  api.post<AuthResponse>("/auth/login", { email, password });

// Plans
export const getPlans = () => api.get<Plan[]>("/plans");
export const getPlan = (id: string) => api.get<Plan>(`/plans/${id}`);

// Subscriptions
export const subscribe = (planType: string, tierName: string) =>
  api.post<Subscription>("/subscriptions", { planType, tierName });

export const getMySubscription = () =>
  api.get<Subscription>("/subscriptions/me");

export const changeTier = (newTierName: string) =>
  api.patch<Subscription>("/subscriptions/tier", { newTierName });

export const cancelSubscription = () =>
  api.delete<{ message: string }>("/subscriptions/me");

// Orders
export const placeOrder = (orderAmount: number) => {
  const userId = getUserId();
  return api.post<OrderResponse>("/orders", { orderAmount, userId });
};

export const getTierProgress = () => {
  const userId = getUserId();
  return api.get<TierProgress>(`/orders/progress/${userId}`);
};

export const getRecentOrders = () => {
  const userId = getUserId();
  return api.get<OrderHistoryItem[]>(`/orders/recent/${userId}`);
};

export default api;
