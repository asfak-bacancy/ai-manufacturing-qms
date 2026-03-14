"use client";

import { useEffect, useState } from "react";

type Severity = "High" | "Medium" | "Low";
type Trend = "up" | "down" | "flat";

type PainItem = {
  id: string;
  label: string;
  context: string;
  base: number;
  cap: number;
  unit: string;
  severity: Severity;
};

type LiveItem = PainItem & {
  value: number;
  trend: Trend;
  delta: number;
};

const BASE_ITEMS: PainItem[] = [
  {
    id: "training",
    label: "Training overdue",
    context: "Certifications expiring this week",
    base: 18,
    cap: 32,
    unit: "people",
    severity: "High",
  },
  {
    id: "capa",
    label: "Open CAPA",
    context: "Corrective actions past due",
    base: 9,
    cap: 22,
    unit: "cases",
    severity: "High",
  },
  {
    id: "audit",
    label: "Audit evidence missing",
    context: "ISO 9001 clause 8 gaps",
    base: 6,
    cap: 16,
    unit: "items",
    severity: "Medium",
  },
  {
    id: "supplier",
    label: "Supplier NCR spike",
    context: "Incoming inspection failures",
    base: 4,
    cap: 12,
    unit: "lots",
    severity: "Medium",
  },
  {
    id: "safety",
    label: "Safety observations",
    context: "Walkthrough backlog",
    base: 11,
    cap: 26,
    unit: "notes",
    severity: "Low",
  },
];

const severityStyles: Record<Severity, string> = {
  High: "bg-rose-500/15 text-rose-700 ring-rose-500/30",
  Medium: "bg-amber-500/15 text-amber-700 ring-amber-500/30",
  Low: "bg-emerald-500/15 text-emerald-700 ring-emerald-500/30",
};

export default function PainPulse() {
  const [items, setItems] = useState<LiveItem[]>(() =>
    BASE_ITEMS.map((item) => ({
      ...item,
      value: item.base,
      trend: "flat",
      delta: 0,
    }))
  );
  const [updatedAt, setUpdatedAt] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => {
      setItems((prev) =>
        prev.map((item) => {
          const drift = Math.floor(Math.random() * 5) - 2;
          const next = Math.max(0, Math.min(item.cap, item.value + drift));
          const trend: Trend = drift === 0 ? "flat" : drift > 0 ? "up" : "down";

          return {
            ...item,
            value: next,
            trend,
            delta: Math.abs(drift),
          };
        })
      );
      setUpdatedAt(Date.now());
    }, 3800);

    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const secondsSince = Math.max(0, Math.floor((now - updatedAt) / 1000));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--muted)]">
            Live Pain Radar
          </p>
          <p className="text-2xl font-semibold text-[var(--ink)]">
            Real-time friction in motion
          </p>
          <p className="mt-1 text-xs text-[var(--muted)]">Updated {secondsSince}s ago</p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Live feed
        </div>
      </div>

      <div className="grid gap-3">
        {items.map((item) => {
          const percentage = Math.round((item.value / item.cap) * 100);
          const trendColor =
            item.trend === "up"
              ? "text-rose-600"
              : item.trend === "down"
              ? "text-emerald-600"
              : "text-[var(--muted)]";
          const trendLabel =
            item.trend === "flat" ? "no change" : item.trend === "up" ? `+${item.delta}` : `-${item.delta}`;

          return (
            <div
              key={item.id}
              className="rounded-2xl border border-[var(--border)] bg-white/80 p-4 shadow-[var(--shadow)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-[var(--ink)]">{item.label}</p>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${severityStyles[item.severity]}`}
                    >
                      {item.severity}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--muted)]">{item.context}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-[var(--ink)]">
                    {item.value} <span className="text-xs text-[var(--muted)]">{item.unit}</span>
                  </p>
                  <p className={`text-xs font-semibold ${trendColor}`}>{trendLabel}</p>
                </div>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-dashed border-[var(--border)] bg-white/70 px-4 py-3 text-xs text-[var(--muted)]">
        <span>Streaming operator, audit, and supplier signals.</span>
        <span className="font-mono text-[var(--ink)]">Pulse: 3.8s</span>
      </div>
    </div>
  );
}
