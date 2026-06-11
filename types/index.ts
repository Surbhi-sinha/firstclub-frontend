export interface Benefit {
  type: string;
  value: number;
  description: string;
}

export interface Tier {
  id?: string;
  name: "SILVER" | "GOLD" | "PLATINUM";
  description: string;
  minOrderCount: number;
  minMonthlySpend: number;
  benefits: Benefit[];
}

export interface Plan {
  id: string;
  planType: "MONTHLY" | "QUARTERLY" | "YEARLY";
  name: string;
  price: number;
  durationDays: number;
  supportedTiers: Tier[];
}

export interface Subscription {
  id: string;
  userId: string;
  planName: string;
  tierName: "SILVER" | "GOLD" | "PLATINUM";
  status: "ACTIVE" | "CANCELLED" | "EXPIRED";
  startDate: string;
  endDate: string;
  daysRemaining: number;
  plan: Plan;
  tier: Tier;
}

export interface TierProgress {
  userId: string;
  orderCount: number;
  totalMonthlySpend: number;
  currentTierName: "SILVER" | "GOLD" | "PLATINUM";
  message: string;
}

export interface AuthResponse {
  token: string;
  userId: string;
  email: string;
  name: string;
  message: string;
}

export interface OrderResponse {
  userId: string;
  orderCount: number;
  totalMonthlySpend: number;
  currentTierName: "SILVER" | "GOLD" | "PLATINUM";
  message: string;
}

export interface OrderHistoryItem {
  id: string;
  amount: number;
  placedAt: string;
}
