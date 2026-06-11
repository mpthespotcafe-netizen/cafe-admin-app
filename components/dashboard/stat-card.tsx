import { LucideIcon, TrendingDown, TrendingUp } from "lucide-react";
import { ReactNode } from "react";

export function StatCard({
  label,
  value,
  icon: Icon,
  detail,
  trend,
}: {
  label: string;
  value: ReactNode;
  icon: LucideIcon;
  detail: string;
  trend?: "up" | "down" | "neutral";
}) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-stone-500">{label}</p>
        <div className="rounded-xl bg-coffee-50 p-2.5 text-coffee-700">
          <Icon size={19} />
        </div>
      </div>
      <p className="mt-4 text-2xl font-bold tracking-tight text-ink">{value}</p>
      <div className="mt-2 flex items-center gap-1.5 text-xs text-stone-500">
        {trend === "up" && <TrendingUp size={14} className="text-emerald-600" />}
        {trend === "down" && <TrendingDown size={14} className="text-red-500" />}
        <span>{detail}</span>
      </div>
    </div>
  );
}
