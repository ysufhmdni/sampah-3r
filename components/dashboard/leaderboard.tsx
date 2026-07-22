import { papanPeringkat } from "@/lib/dummy-data";
import { Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

export function Leaderboard() {
  const max = papanPeringkat[0].poin;

  return (
    <div className="rounded-xl border border-ink/10 bg-white p-6">
      <div className="flex items-center gap-2 mb-4">
        <Trophy size={16} className="text-anorganik" />
        <h3 className="font-display font-semibold">Papan Peringkat RT</h3>
      </div>

      <ul className="flex flex-col gap-4">
        {papanPeringkat.map((row, i) => (
          <li key={row.rt} className="flex items-center gap-3">
            <span
              className={cn(
                "grid place-items-center w-6 h-6 rounded-full font-mono text-xs shrink-0",
                i === 0 ? "bg-brand text-brand-foreground" : "bg-ink/5 text-ink/50"
              )}
            >
              {i + 1}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="font-medium">{row.rt}</span>
                <span className="font-mono text-xs text-ink/50">{row.poin.toLocaleString("id-ID")} poin</span>
              </div>
              <div className="h-1.5 rounded-full bg-ink/5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-brand"
                  style={{ width: `${(row.poin / max) * 100}%` }}
                />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}