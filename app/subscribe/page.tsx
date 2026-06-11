"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { getPlans, subscribe } from "@/lib/api";
import { Plan } from "@/types";
import { Button } from "@/components/ui/button";
import { TierBadge } from "@/components/TierBadge";
import { useToast } from "@/hooks/useToast";
import { isAuthenticated } from "@/lib/auth";
import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type TierName = "SILVER" | "GOLD" | "PLATINUM";
type PlanType = "MONTHLY" | "QUARTERLY" | "YEARLY";

interface SubscribePageProps {
  searchParams: Promise<{ planType?: string }>;
}

export default function SubscribePage({ searchParams }: SubscribePageProps) {
  const router = useRouter();
  const { toast } = useToast();
  const resolvedParams = use(searchParams);

  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanType | null>(
    (resolvedParams.planType as PlanType) || null
  );
  const [selectedTier, setSelectedTier] = useState<TierName | null>(null);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login");
      return;
    }
    getPlans()
      .then(({ data }) => setPlans(data))
      .finally(() => setLoading(false));
  }, [router]);

  const handleSubscribe = async () => {
    if (!selectedPlan || !selectedTier) {
      toast({ title: "Please select a plan and tier", variant: "error" });
      return;
    }
    setSubmitting(true);
    try {
      await subscribe(selectedPlan, selectedTier);
      toast({ title: "Subscription activated!", variant: "success" });
      router.push("/dashboard");
    } catch {
      toast({ title: "Subscription failed", description: "You may already have an active subscription.", variant: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  const activePlan = plans.find((p) => p.planType === selectedPlan) || null;

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#00D2FF]" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white">Choose Your Plan</h1>
        <p className="mt-2 text-[#94A3B8]">Select a duration and tier to get started</p>
      </div>

      <div>
        <div className="mb-4 flex items-center gap-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[#94A3B8]">
            Step 1 — Select Duration
          </h2>
          <div className="h-px flex-1 bg-white/10" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {plans.map((plan) => (
            <button
              key={plan.planType}
              onClick={() => {
                setSelectedPlan(plan.planType);
                setSelectedTier(null);
              }}
              className={cn(
                "rounded-xl border bg-[#1E293B] p-5 text-left transition-all",
                selectedPlan === plan.planType
                  ? "border-[#00D2FF] ring-1 ring-[#00D2FF]/40"
                  : "border-white/10 hover:border-white/20"
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-white">{plan.name}</span>
                {selectedPlan === plan.planType && (
                  <Check className="h-5 w-5 text-[#00D2FF]" />
                )}
              </div>
              <div className="mt-1 text-2xl font-bold text-white">
                ₹{plan.price.toLocaleString()}
              </div>
              <div className="text-sm text-[#94A3B8]">{plan.durationDays} days</div>
            </button>
          ))}
        </div>
      </div>

      {activePlan && (
        <div>
          <div className="mb-4 flex items-center gap-3">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#94A3B8]">
              Step 2 — Select Tier
            </h2>
            <div className="h-px flex-1 bg-white/10" />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {activePlan.supportedTiers.map((tier) => (
              <button
                key={tier.name}
                onClick={() => setSelectedTier(tier.name)}
                className={cn(
                  "rounded-xl border bg-[#1E293B] p-5 text-left transition-all",
                  selectedTier === tier.name
                    ? "border-[#00D2FF] ring-1 ring-[#00D2FF]/40"
                    : "border-white/10 hover:border-white/20"
                )}
              >
                <div className="mb-2 flex items-center justify-between">
                  <TierBadge tier={tier.name} size="sm" />
                  {selectedTier === tier.name && (
                    <Check className="h-5 w-5 text-[#00D2FF]" />
                  )}
                </div>
                <p className="text-sm text-[#94A3B8]">{tier.description}</p>
                <ul className="mt-3 space-y-1">
                  {tier.benefits.map((b, i) => (
                    <li key={i} className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
                      <Check className="h-3 w-3 text-[#00D2FF]" />
                      {b.description}
                    </li>
                  ))}
                </ul>
              </button>
            ))}
          </div>
        </div>
      )}

      {selectedPlan && selectedTier && (
        <div className="rounded-xl border border-[#00D2FF]/30 bg-[#1E293B] p-6">
          <h3 className="mb-1 text-lg font-semibold text-white">Subscription Summary</h3>
          <p className="mb-4 text-sm text-[#94A3B8]">Review before confirming</p>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1.5 text-sm">
              <div className="text-[#94A3B8]">
                Plan: <span className="font-medium text-white">{activePlan?.name}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#94A3B8]">
                Tier: <TierBadge tier={selectedTier} size="sm" />
              </div>
              <div className="text-[#94A3B8]">
                Price:{" "}
                <span className="font-medium text-white">₹{activePlan?.price.toLocaleString()}</span>
              </div>
            </div>
            <Button
              onClick={handleSubscribe}
              disabled={submitting}
              size="lg"
              className="rounded-xl bg-[#00D2FF] font-semibold text-[#0A0F1C] hover:bg-[#00D2FF]/90"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              Confirm Subscription
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
