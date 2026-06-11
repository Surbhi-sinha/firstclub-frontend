"use client";

import { Plan } from "@/types";
import { Button } from "@/components/ui/button";
import { TierBadge } from "./TierBadge";
import { Check, Calendar } from "lucide-react";
import { useRouter } from "next/navigation";

interface PlanCardProps {
  plan: Plan;
  showSubscribeButton?: boolean;
}

const durationLabel: Record<string, string> = {
  MONTHLY: "/ month",
  QUARTERLY: "/ quarter",
  YEARLY: "/ year",
};

export function PlanCard({ plan, showSubscribeButton = true }: PlanCardProps) {
  const router = useRouter();
  const isPopular = plan.planType === "QUARTERLY";

  return (
    <div
      className={`relative flex flex-col rounded-xl border bg-[#1E293B] ${
        isPopular ? "border-[#00D2FF]" : "border-white/10"
      }`}
    >
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="rounded-full bg-[#00D2FF] px-3 py-0.5 text-xs font-semibold text-[#0A0F1C]">
            MOST POPULAR
          </span>
        </div>
      )}

      <div className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
          <div className="flex items-center gap-1 rounded-full bg-[#334155] px-2 py-0.5 text-xs text-[#94A3B8]">
            <Calendar className="h-3.5 w-3.5" />
            {plan.durationDays} days
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-1">
          <span className="text-3xl font-bold text-white">₹{plan.price.toLocaleString()}</span>
          <span className="text-[#94A3B8]">{durationLabel[plan.planType]}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 px-6 pb-6">
        {plan.supportedTiers.map((tier) => (
          <div key={tier.name} className="rounded-lg border border-white/10 bg-[#0A0F1C]/50 p-4">
            <div className="mb-2 flex items-center gap-2">
              <TierBadge tier={tier.name} size="sm" />
            </div>
            <p className="mb-3 text-xs text-[#94A3B8]">{tier.description}</p>
            <ul className="space-y-1.5">
              {tier.benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#94A3B8]">
                  <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[#00D2FF]" />
                  {b.description}
                </li>
              ))}
            </ul>
            <div className="mt-3 flex gap-3 text-xs text-[#475569]">
              <span>Min {tier.minOrderCount} orders</span>
              <span>·</span>
              <span>Min ₹{tier.minMonthlySpend.toLocaleString()} spend</span>
            </div>
          </div>
        ))}

        {showSubscribeButton && (
          <Button
            className={`mt-auto w-full rounded-xl font-semibold ${
              isPopular
                ? "bg-[#00D2FF] text-[#0A0F1C] hover:bg-[#00D2FF]/90"
                : "bg-[#334155] text-white hover:bg-[#334155]/80"
            }`}
            onClick={() => router.push(`/subscribe?planType=${plan.planType}`)}
          >
            Choose {plan.name}
          </Button>
        )}
      </div>
    </div>
  );
}
