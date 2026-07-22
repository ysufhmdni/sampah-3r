import { Bell, Search } from "lucide-react";

export function DashboardTopbar() {
  const today = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="flex items-center justify-between gap-4 px-6 md:px-8 py-5 border-b border-ink/10">
      <div>
        <h1 className="font-display text-xl font-semibold tracking-tight">
          Selamat pagi, Admin RW 03
        </h1>
        <p className="text-sm text-ink/60 capitalize">{today}</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 rounded-full border border-ink/10 bg-white px-3 py-2 text-sm text-ink/50 w-56">
          <Search size={15} />
          <span>Cari warga, RT...</span>
        </div>
        <button className="relative grid place-items-center w-9 h-9 rounded-full border border-ink/10 bg-white">
          <Bell size={16} />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-residu" />
        </button>
        <div className="w-9 h-9 rounded-full bg-brand/90 text-brand-foreground grid place-items-center font-display text-sm font-semibold">
          RW
        </div>
      </div>
    </header>
  );
}