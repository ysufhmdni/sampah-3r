"use client";

import { komposisiSampah } from "@/lib/dummy-data";

const colorMap: Record<string, string> = {
  organik: "#5B8C3E",
  anorganik: "#D6A536",
  daurulang: "#3E7CA6",
  residu: "#C1443C",
};

const RADIUS = 70;
const STROKE = 20;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const GAP = 6; // visual gap between segments, in degrees-equivalent length

export function CompositionRing() {
  const total = komposisiSampah.reduce((sum, k) => sum + k.kg, 0);
  let offsetAccum = 0;

  return (
    <div className="rounded-xl border border-ink/10 bg-white p-6 flex flex-col gap-6">
      <div>
        <h3 className="font-display font-semibold">Komposisi Sampah</h3>
        <p className="text-sm text-ink/50">Total {total} kg terkumpul bulan ini</p>
      </div>

      <div className="flex items-center justify-center">
        <svg width="200" height="200" viewBox="0 0 200 200" className="-rotate-90">
          <circle cx="100" cy="100" r={RADIUS} fill="none" stroke="#EAE8DC" strokeWidth={STROKE} />
          {komposisiSampah.map((item) => {
            const fraction = item.kg / total;
            const length = fraction * CIRCUMFERENCE - GAP;
            const dashArray = `${Math.max(length, 0)} ${CIRCUMFERENCE}`;
            const dashOffset = -offsetAccum;
            offsetAccum += fraction * CIRCUMFERENCE;
            return (
              <circle
                key={item.kategori}
                cx="100"
                cy="100"
                r={RADIUS}
                fill="none"
                stroke={colorMap[item.kategori]}
                strokeWidth={STROKE}
                strokeDasharray={dashArray}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
              />
            );
          })}
          <text
            x="100"
            y="100"
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-ink font-display"
            style={{ fontSize: 22, fontWeight: 600 }}
            transform="rotate(90 100 100)"
          >
            {total}
          </text>
          <text
            x="100"
            y="122"
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-ink/50"
            style={{ fontSize: 11 }}
            transform="rotate(90 100 100)"
          >
            kg / bulan
          </text>
        </svg>
      </div>

      <ul className="grid grid-cols-2 gap-3">
        {komposisiSampah.map((item) => (
          <li key={item.kategori} className="flex items-center gap-2 text-sm">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: colorMap[item.kategori] }}
            />
            <span className="text-ink/70">{item.label}</span>
            <span className="ml-auto font-mono text-xs text-ink/50">
              {Math.round((item.kg / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}