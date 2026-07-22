"use client";

import {
  LayoutGrid,
  Truck,
  Recycle,
  Users,
  FileBarChart,
  Settings,
  Leaf,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const navItems = [
  { label: "Ringkasan", icon: LayoutGrid },
  { label: "Penjemputan", icon: Truck },
  { label: "Bank Sampah", icon: Recycle },
  { label: "Komunitas", icon: Users },
  { label: "Laporan", icon: FileBarChart },
  { label: "Pengaturan", icon: Settings },
];

export function DashboardSidebar() {
  const [active, setActive] = useState("Ringkasan");

  return (
    <aside className="hidden md:flex md:flex-col w-64 shrink-0 border-r border-ink/10 bg-white/60 px-4 py-6">
      <div className="flex items-center gap-2 px-2 mb-8">
        <div className="grid place-items-center w-9 h-9 rounded-full bg-brand text-brand-foreground">
          <Leaf size={18} />
        </div>
        <span className="font-display font-semibold text-lg tracking-tight">
          Sampah3R
        </span>
      </div>

      <nav className="flex flex-col gap-1">
        {navItems.map(({ label, icon: Icon }) => {
          const isActive = active === label;
          return (
            <button
              key={label}
              onClick={() => setActive(label)}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors text-left",
                isActive
                  ? "bg-brand text-brand-foreground"
                  : "text-ink/70 hover:bg-brand/10 hover:text-ink"
              )}
            >
              <Icon size={17} />
              {label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-xl bg-organik/10 border border-organik/20 p-4">
        <p className="text-xs font-medium text-organik font-display">Tips Hari Ini</p>
        <p className="text-xs text-ink/70 mt-1 leading-relaxed">
          Pisahkan minyak jelantah dari sampah organik — bisa disetor terpisah ke bank sampah.
        </p>
      </div>
    </aside>
  );
}