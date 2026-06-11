import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#00D2FF]/20 text-[#00D2FF]",
        secondary: "bg-[#334155] text-[#94A3B8]",
        destructive: "bg-red-900/60 text-red-400",
        outline: "border border-white/20 text-[#94A3B8]",
        silver: "bg-slate-700 text-slate-200",
        gold: "bg-amber-900/60 text-amber-300",
        platinum: "bg-purple-900/60 text-purple-300",
        success: "bg-green-900/60 text-green-400",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
