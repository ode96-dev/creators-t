"use client";

import { cn } from "@/lib/utils";

interface StatusCardProps {
  label: string;
  count: number;
  color: "blue" | "amber" | "emerald" | "rose" | "neutral";
}

const StatusCard = ({ label, count, color }: StatusCardProps) => {
  const colorMap = {
    blue: "border-blue-200 bg-blue-200/50 text-blue-700",
    amber: "border-amber-200 bg-amber-200/50 text-amber-700",
    emerald: "border-emerald-200 bg-emerald-200/50 text-emerald-700",
    rose: "border-rose-200 bg-rose-200/50 text-rose-700",
    neutral: "border-border bg-muted/30 text-foreground",
  };

  return (
    <div
      className={cn(
        "rounded-sm border p-6 shadow-xs transition-all hover:shadow-md",
        colorMap[color],
      )}
    >
      <p className="text-xs font-bold uppercase tracking-wider opacity-70 mb-2">
        {label}
      </p>
      <p className="text-4xl font-extrabold tabular-nums">
        {count.toLocaleString()}
      </p>
    </div>
  );
};

export default StatusCard;
