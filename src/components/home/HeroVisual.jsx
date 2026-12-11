import { Area, AreaChart, ResponsiveContainer } from "recharts";
import ProfilePhoto from "../common/ProfilePhoto";

const series = [
  { step: "1", value: 18 },
  { step: "2", value: 26 },
  { step: "3", value: 22 },
  { step: "4", value: 34 },
  { step: "5", value: 31 },
  { step: "6", value: 42 },
  { step: "7", value: 38 },
  { step: "8", value: 49 },
];

const focuses = ["Analytics", "Statistics", "Machine learning"];

export default function HeroVisual() {
  return (
    <div className="relative">
      <svg
        className="pointer-events-none absolute -left-10 -top-6 hidden h-32 w-32 text-accent/35 lg:block"
        viewBox="0 0 160 160"
        aria-hidden="true"
      >
        <circle cx="28" cy="36" r="4" fill="currentColor" />
        <circle cx="78" cy="22" r="4" fill="currentColor" />
        <circle cx="126" cy="58" r="4" fill="currentColor" />
        <circle cx="54" cy="96" r="4" fill="currentColor" />
        <circle cx="112" cy="118" r="4" fill="currentColor" />
        <path
          d="M28 36 L78 22 L126 58 L112 118 L54 96 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
        />
      </svg>

      <ProfilePhoto />

      <ul className="mt-4 grid grid-cols-3 gap-2">
        {focuses.map((focus) => (
          <li
            key={focus}
            className="rounded-xl border border-line bg-card px-2 py-3 text-center text-xs font-medium text-ink shadow-card"
          >
            {focus}
          </li>
        ))}
      </ul>

      <div className="mt-4 rounded-2xl border border-line bg-card p-4 shadow-card">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Analytical workflow
          </p>
          <span className="font-mono text-[11px] text-accent">EDA → Model</span>
        </div>
        <div className="mt-2 h-24" aria-hidden="true">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={series} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
              <Area
                type="monotone"
                dataKey="value"
                stroke="#4385A5"
                strokeWidth={2}
                fill="#4385A5"
                fillOpacity={0.16}
                dot={false}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Data cleaning, statistical exploration, and predictive modeling.
        </p>
      </div>
    </div>
  );
}
