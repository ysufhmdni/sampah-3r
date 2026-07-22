"use client";

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { trenMingguan } from "@/lib/dummy-data";

export function WeeklyTrendChart() {
  return (
    <div className="rounded-xl border border-ink/10 bg-white p-6 flex-1 min-w-0">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display font-semibold">Tren Pengumpulan Mingguan</h3>
          <p className="text-sm text-ink/50">Organik vs. anorganik, dalam kg</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-ink/60">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-organik" /> Organik
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-anorganik" /> Anorganik
          </span>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={trenMingguan} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="organikFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5B8C3E" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#5B8C3E" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="anorganikFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D6A536" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#D6A536" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#EAE8DC" vertical={false} />
            <XAxis dataKey="hari" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#1C2B1E99" }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#1C2B1E99" }} />
            <Tooltip
              contentStyle={{ borderRadius: 8, border: "1px solid #EAE8DC", fontSize: 12 }}
              labelStyle={{ fontWeight: 600 }}
            />
            <Area type="monotone" dataKey="organik" stroke="#5B8C3E" fill="url(#organikFill)" strokeWidth={2} />
            <Area type="monotone" dataKey="anorganik" stroke="#D6A536" fill="url(#anorganikFill)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}