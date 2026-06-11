import { Crown, Star, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

interface TierBadgeProps {
  tier: "SILVER" | "GOLD" | "PLATINUM";
  size?: "sm" | "md";
}

const tierConfig = {
  SILVER: {
    className: "bg-slate-700 text-slate-200",
    icon: Shield,
    label: "Silver",
  },
  GOLD: {
    className: "bg-amber-900/60 text-amber-300",
    icon: Star,
    label: "Gold",
  },
  PLATINUM: {
    className: "bg-purple-900/60 text-purple-300",
    icon: Crown,
    label: "Platinum",
  },
};

export function TierBadge({ tier, size = "md" }: TierBadgeProps) {
  const config = tierConfig[tier];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-semibold",
        config.className,
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"
      )}
    >
      <Icon className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} />
      {config.label}
    </span>
  );
}
