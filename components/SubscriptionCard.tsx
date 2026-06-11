"use client";

import { Subscription } from "@/types";
import { Button } from "@/components/ui/button";
import { TierBadge } from "./TierBadge";
import { CalendarDays, Check, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface SubscriptionCardProps {
  subscription: Subscription;
  onChangeTier: (tier: "SILVER" | "GOLD" | "PLATINUM") => void;
  onCancel: () => void;
  loading?: boolean;
}

const TIERS = ["SILVER", "GOLD", "PLATINUM"] as const;

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function SubscriptionCard({
  subscription,
  onChangeTier,
  onCancel,
  loading,
}: SubscriptionCardProps) {
  const currentIdx = TIERS.indexOf(subscription.tierName);

  return (
    <div className="rounded-xl border border-white/10 bg-[#1E293B]">
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-white">Your Subscription</h3>
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 text-xs font-semibold",
              subscription.status === "ACTIVE"
                ? "bg-green-900/60 text-green-400"
                : "bg-red-900/60 text-red-400"
            )}
          >
            {subscription.status}
          </span>
        </div>
      </div>

      <div className="space-y-5 px-6 pb-6">
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#94A3B8]">Plan</span>
            <span className="font-medium text-white">{subscription.planName}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#94A3B8]">Tier</span>
            <TierBadge tier={subscription.tierName} size="sm" />
          </div>
        </div>

        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-1.5 text-[#94A3B8]">
            <CalendarDays className="h-4 w-4" />
            <span>Started {formatDate(subscription.startDate)}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[#94A3B8]">
            <CalendarDays className="h-4 w-4" />
            <span>Expires {formatDate(subscription.endDate)}</span>
          </div>
          <div className="flex items-center gap-1.5 font-medium text-[#00D2FF]">
            <Clock className="h-4 w-4" />
            <span>{subscription.daysRemaining} days remaining</span>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#94A3B8]">
            Current Benefits
          </p>
          <ul className="space-y-2">
            {subscription.tier?.benefits?.map((b, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-[#94A3B8]">
                <Check className="h-4 w-4 flex-shrink-0 text-[#00D2FF]" />
                {b.description}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#94A3B8]">
            Change Tier
          </p>
          <div className="flex flex-wrap gap-2">
            {TIERS.map((tier, idx) => (
              <button
                key={tier}
                disabled={loading || tier === subscription.tierName}
                onClick={() => onChangeTier(tier)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold transition-colors disabled:pointer-events-none disabled:opacity-60",
                  tier === subscription.tierName
                    ? "bg-[#00D2FF] text-[#0A0F1C]"
                    : "bg-[#334155] text-white hover:bg-[#334155]/80"
                )}
              >
                {tier === subscription.tierName
                  ? "Current"
                  : idx > currentIdx
                  ? `Upgrade to ${tier}`
                  : `Downgrade to ${tier}`}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 pt-4">
          <button
            disabled={loading}
            onClick={onCancel}
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-red-400 transition-colors hover:bg-red-900/20 disabled:pointer-events-none disabled:opacity-60"
          >
            Cancel Subscription
          </button>
        </div>
      </div>
    </div>
  );
}
