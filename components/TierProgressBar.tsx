import { TierProgress } from "@/types";
import { Progress } from "@/components/ui/progress";
import { TierBadge } from "./TierBadge";
import { Crown, ShoppingBag, TrendingUp } from "lucide-react";

interface TierProgressBarProps {
  progress: TierProgress;
}

const TIER_ORDER = ["SILVER", "GOLD", "PLATINUM"] as const;

const TIER_THRESHOLDS: Record<string, { orders: number; spend: number }> = {
  SILVER: { orders: 0, spend: 0 },
  GOLD: { orders: 5, spend: 5000 },
  PLATINUM: { orders: 15, spend: 20000 },
};

export function TierProgressBar({ progress }: TierProgressBarProps) {
  const currentIdx = TIER_ORDER.indexOf(progress.currentTierName as typeof TIER_ORDER[number]);
  const isMaxTier = currentIdx === TIER_ORDER.length - 1;
  const nextTier = isMaxTier ? null : TIER_ORDER[currentIdx + 1];
  const nextThreshold = nextTier ? TIER_THRESHOLDS[nextTier] : null;

  const orderPct = nextThreshold
    ? Math.min(100, (progress.orderCount / nextThreshold.orders) * 100)
    : 100;
  const spendPct = nextThreshold
    ? Math.min(100, (progress.totalMonthlySpend / nextThreshold.spend) * 100)
    : 100;

  return (
    <div className="rounded-xl border border-white/10 bg-[#1E293B]">
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-white">Tier Progress</h3>
          <TierBadge tier={progress.currentTierName} size="sm" />
        </div>
      </div>

      <div className="space-y-5 px-6 pb-6">
        {isMaxTier ? (
          <>
            <div className="flex items-center gap-3 rounded-lg bg-purple-900/20 border border-purple-500/20 px-4 py-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-purple-900/60">
                <Crown className="h-4 w-4 text-purple-300" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">You&apos;re on the highest tier.</p>
                <p className="text-xs text-[#94A3B8]">Enjoy all Platinum benefits!</p>
              </div>
            </div>

            <p className="text-xs font-semibold uppercase tracking-widest text-[#475569]">
              This month&apos;s activity
            </p>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1.5 text-[#94A3B8]">
                  <ShoppingBag className="h-4 w-4" />
                  Orders placed
                </span>
                <span className="font-medium text-white">{progress.orderCount}</span>
              </div>
              <Progress value={100} />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1.5 text-[#94A3B8]">
                  <TrendingUp className="h-4 w-4" />
                  Monthly spend
                </span>
                <span className="font-medium text-white">
                  ₹{progress.totalMonthlySpend.toLocaleString()}
                </span>
              </div>
              <Progress value={100} />
            </div>
          </>
        ) : (
          <>
            <p className="text-sm text-[#94A3B8]">{progress.message}</p>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1.5 text-[#94A3B8]">
                  <ShoppingBag className="h-4 w-4" />
                  Orders
                </span>
                <span className="font-medium text-white">
                  {progress.orderCount} / {nextThreshold?.orders}
                </span>
              </div>
              <Progress value={orderPct} />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1.5 text-[#94A3B8]">
                  <TrendingUp className="h-4 w-4" />
                  Monthly Spend
                </span>
                <span className="font-medium text-white">
                  ₹{progress.totalMonthlySpend.toLocaleString()} / ₹{nextThreshold?.spend.toLocaleString()}
                </span>
              </div>
              <Progress value={spendPct} />
            </div>

            <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
              <span>Next tier:</span>
              {nextTier && <TierBadge tier={nextTier} size="sm" />}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
