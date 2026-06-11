"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  getMySubscription,
  getTierProgress,
  getRecentOrders,
  changeTier,
  cancelSubscription,
  placeOrder,
} from "@/lib/api";
import { Subscription, TierProgress, OrderHistoryItem } from "@/types";
import { getUserId } from "@/lib/auth";
import { RecentOrders } from "@/components/RecentOrders";
import { SubscriptionCard } from "@/components/SubscriptionCard";
import { TierProgressBar } from "@/components/TierProgressBar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/useToast";
import { isAuthenticated } from "@/lib/auth";
import { Loader2, ShoppingCart, Plus } from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [progress, setProgress] = useState<TierProgress | null>(null);
  const [recentOrders, setRecentOrders] = useState<OrderHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [orderAmount, setOrderAmount] = useState("");
  const [noSub, setNoSub] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      const subRes = await getMySubscription();
      setSubscription(subRes.data);
      setNoSub(false);

      // Only fetch progress once we know a subscription exists
      try {
        const progRes = await getTierProgress();
        setProgress(progRes.data);
      } catch {
        setProgress({
          userId: getUserId() ?? "",
          orderCount: 0,
          totalMonthlySpend: 0,
          currentTierName: "SILVER",
          message: "Place your first order to start earning tier progress.",
        });
      }

      try {
        const ordersRes = await getRecentOrders();
        setRecentOrders(ordersRes.data);
      } catch (err) {
        console.error("[RecentOrders] fetch failed:", err);
        setRecentOrders([]);
      }
    } catch (err: unknown) {
      const status = (err as { response?: { status?: number } })?.response?.status;
      if (status === 404 || status === 400 || status === 403) {
        setNoSub(true);
      } else {
        toast({ title: "Failed to load dashboard", variant: "error" });
      }
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login");
      return;
    }
    fetchData();
  }, [fetchData, router]);

  const getErrMsg = (err: unknown, fallback: string) =>
    (err as { response?: { data?: { error?: string } } })?.response?.data?.error ?? fallback;

  const handleChangeTier = async (tier: "SILVER" | "GOLD" | "PLATINUM") => {
    setActionLoading(true);
    try {
      await changeTier(tier);
      toast({ title: `Tier changed to ${tier}`, variant: "success" });
      await fetchData();
    } catch (err) {
      toast({ title: getErrMsg(err, "Failed to change tier"), variant: "error" });
    } finally {
      setActionLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!confirm("Are you sure you want to cancel your subscription?")) return;
    setActionLoading(true);
    try {
      await cancelSubscription();
      toast({ title: "Subscription cancelled", variant: "success" });
      setSubscription(null);
      setNoSub(true);
    } catch (err) {
      toast({ title: getErrMsg(err, "Failed to cancel subscription"), variant: "error" });
    } finally {
      setActionLoading(false);
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(orderAmount);
    if (!amount || amount <= 0) {
      toast({ title: "Enter a valid order amount", variant: "error" });
      return;
    }
    setActionLoading(true);
    try {
      const { data } = await placeOrder(amount);
      toast({ title: "Order placed!", description: data.message, variant: "success" });
      setOrderAmount("");
      await fetchData();
    } catch (err) {
      toast({ title: getErrMsg(err, "Failed to place order"), variant: "error" });
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#00D2FF]" />
      </div>
    );
  }

  if (noSub) {
    return (
      <div className="flex flex-col items-center justify-center gap-6 py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1E293B] border border-white/10">
          <ShoppingCart className="h-8 w-8 text-[#00D2FF]" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">No Active Subscription</h2>
          <p className="mt-1 text-[#94A3B8]">Subscribe to a plan to unlock membership benefits.</p>
        </div>
        <Button
          onClick={() => router.push("/subscribe")}
          className="rounded-xl bg-[#00D2FF] font-semibold text-[#0A0F1C] hover:bg-[#00D2FF]/90"
        >
          Browse Plans
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-sm text-[#94A3B8]">Manage your membership and track your tier progress</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {subscription && (
          <SubscriptionCard
            subscription={subscription}
            onChangeTier={handleChangeTier}
            onCancel={handleCancel}
            loading={actionLoading}
          />
        )}

        {progress && <TierProgressBar progress={progress} />}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="rounded-xl border border-white/10 bg-[#1E293B]">
        <div className="p-6 pb-4">
          <h3 className="flex items-center gap-2 font-semibold text-white">
            <ShoppingCart className="h-5 w-5 text-[#00D2FF]" />
            Simulate an Order
          </h3>
        </div>
        <div className="px-6 pb-6">
          <form onSubmit={handlePlaceOrder} className="flex gap-3">
            <Input
              type="number"
              placeholder="Order amount (₹)"
              value={orderAmount}
              onChange={(e) => setOrderAmount(e.target.value)}
              min="1"
              className="max-w-xs border-[#334155] bg-[#0A0F1C] text-white placeholder:text-[#475569] focus:border-[#00D2FF] focus:ring-[#00D2FF]/20"
            />
            <Button
              type="submit"
              disabled={actionLoading}
              className="gap-1.5 rounded-xl bg-[#00D2FF] font-semibold text-[#0A0F1C] hover:bg-[#00D2FF]/90"
            >
              {actionLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
              Place Order
            </Button>
          </form>
          <p className="mt-2 text-xs text-[#475569]">
            Placing orders accumulates toward your next tier upgrade.
          </p>
        </div>
      </div>
      <RecentOrders orders={recentOrders} />
        </div>
    </div>
  );
}
