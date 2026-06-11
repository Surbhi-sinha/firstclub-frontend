"use client";

import { useEffect, useState } from "react";
import { getPlans } from "@/lib/api";
import { Plan } from "@/types";
import { PlanCard } from "@/components/PlanCard";
import { Loader2 } from "lucide-react";

export default function PlansPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getPlans()
      .then(({ data }) => setPlans(data))
      .catch(() => setError("Failed to load plans. Make sure the backend is running."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#00D2FF]" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-900/50 bg-red-950/30 p-6 text-center text-red-400">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white">Membership Plans</h1>
        <p className="mt-2 text-[#94A3B8]">
          Choose a plan and tier that fits your shopping habits. Upgrade automatically as you spend more.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </div>
    </div>
  );
}
