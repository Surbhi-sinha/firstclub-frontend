"use client";

import { OrderHistoryItem } from "@/types";
import { ShoppingCart } from "lucide-react";

interface RecentOrdersProps {
  orders: OrderHistoryItem[];
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatTime(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function RecentOrders({ orders }: RecentOrdersProps) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#1E293B]">
      <div className="flex items-center gap-2 px-6 py-4 border-b border-white/10">
        <ShoppingCart className="h-4 w-4 text-[#00D2FF]" />
        <h3 className="font-semibold text-white">Recent Orders</h3>
      </div>

      {orders.length === 0 ? (
        <div className="px-6 py-8 text-center">
          <p className="text-sm text-[#475569]">No orders placed yet.</p>
          <p className="mt-1 text-xs text-[#334155]">
            Place an order to start building your tier progress.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-white/5">
          {orders.map((order) => (
            <li
              key={order.id}
              className="flex items-center justify-between px-6 py-4"
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium text-white">
                  {formatDate(order.placedAt)}
                </span>
                <span className="text-xs text-[#475569]">
                  {formatTime(order.placedAt)}
                </span>
              </div>
              <span className="text-sm font-semibold text-[#00D2FF]">
                ₹{order.amount.toLocaleString("en-IN")}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
