import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  unit?: string;
  delta: string;
  deltaDirection: "up" | "down";
  icon: LucideIcon;
  accent: "brand" | "organik" | "anorganik" | "daurulang";
}

const accentMap = {
  brand: "bg-brand/10 text-brand",
  organik: "bg-organik/10 text-organik",
  anorganik: "bg-anorganik/10 text-anorganik",
  daurulang: "bg-daurulang/10 text-daurulang",
};

export function StatCard({ label, value, unit, delta, deltaDirection, icon: Icon, accent }: StatCardProps) {
  return (
    <div className="rounded-xl border border-ink/10 bg-white p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-ink/60">{label}</span>
        <div className={cn("grid place-items-center w-8 h-8 rounded-lg", accentMap[accent])}>
          <Icon size={16} />
        </div>
      </div>
      <div className="flex items-end gap-2">
        <span className="font-mono text-2xl font-medium tracking-tight">{value}</span>
        {unit && <span className="text-sm text-ink/50 mb-0.5">{unit}</span>}
      </div>
      <span
        className={cn(
          "text-xs font-medium w-fit rounded-full px-2 py-0.5",
          deltaDirection === "up" ? "bg-organik/10 text-organik" : "bg-residu/10 text-residu"
        )}
      >
        {deltaDirection === "up" ? "↑" : "↓"} {delta} minggu ini
      </span>
    </div>
  );
}