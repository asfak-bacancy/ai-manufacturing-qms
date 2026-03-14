"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getSupabaseBrowser } from "@/lib/supabase/client";

type RangeOption = { label: string; days: number };
type ActivityItem = {
  id: string;
  title?: string | null;
  name?: string | null;
  owner?: string | null;
  status?: string | null;
  created_at?: string | null;
};

const ranges: RangeOption[] = [
  { label: "7D", days: 7 },
  { label: "30D", days: 30 },
  { label: "90D", days: 90 },
];

const formatDate = (value?: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  return date.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
};

const calcTrend = (current: number, previous: number) => {
  if (previous === 0) return current > 0 ? 100 : 0;
  return Math.round(((current - previous) / previous) * 100);
};

export default function DashboardPage() {
  const [supabase] = useState(() => getSupabaseBrowser());
  const [range, setRange] = useState<RangeOption>(ranges[1]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>("");
  const [error, setError] = useState("");

  const [metrics, setMetrics] = useState({
    ncOpen: 0,
    auditsPlanned: 0,
    incidents: 0,
    complianceDue: 0,
    complianceOverdue: 0,
    trainingExpiring: 0,
    highIncidents: 0,
    trendNc: 0,
    trendIncidents: 0,
    severity: { low: 0, medium: 0, high: 0 },
    recentNc: [] as ActivityItem[],
    recentAudits: [] as ActivityItem[],
    recentIncidents: [] as ActivityItem[],
  });

  const qualityScore = useMemo(() => {
    const penalty =
      metrics.ncOpen * 4 + metrics.complianceOverdue * 5 + metrics.highIncidents * 6 + metrics.trainingExpiring * 3;
    return Math.max(20, Math.min(98, 100 - penalty));
  }, [metrics]);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError("");
      const now = new Date();
      const since = new Date(now.getTime() - range.days * 24 * 60 * 60 * 1000);
      const previousSince = new Date(now.getTime() - range.days * 2 * 24 * 60 * 60 * 1000);
      const todayStr = now.toISOString().slice(0, 10);
      const soonStr = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

      const [
        ncResult,
        ncPrev,
        auditsResult,
        incidentsResult,
        incidentsPrev,
        complianceDueResult,
        complianceOverdueResult,
        trainingResult,
        recentNc,
        recentAudits,
        recentIncidents,
      ] = await Promise.all([
        supabase
          .from("nonconformances")
          .select("id, severity, created_at", { count: "exact" })
          .eq("status", "open")
          .gte("created_at", since.toISOString()),
        supabase
          .from("nonconformances")
          .select("id", { count: "exact", head: true })
          .eq("status", "open")
          .gte("created_at", previousSince.toISOString())
          .lt("created_at", since.toISOString()),
        supabase
          .from("audits")
          .select("id", { count: "exact", head: true })
          .eq("status", "planned")
          .lte("due_date", soonStr)
          .gte("due_date", todayStr),
        supabase
          .from("incidents")
          .select("id, severity, created_at", { count: "exact" })
          .gte("created_at", since.toISOString()),
        supabase
          .from("incidents")
          .select("id", { count: "exact", head: true })
          .gte("created_at", previousSince.toISOString())
          .lt("created_at", since.toISOString()),
        supabase
          .from("compliance_items")
          .select("id", { count: "exact", head: true })
          .neq("status", "completed")
          .gte("due_date", todayStr)
          .lte("due_date", soonStr),
        supabase
          .from("compliance_items")
          .select("id", { count: "exact", head: true })
          .neq("status", "completed")
          .lt("due_date", todayStr),
        supabase.from("training_records").select("id, due_date, data, status"),
        supabase
          .from("nonconformances")
          .select("id, title, owner, status, created_at")
          .order("created_at", { ascending: false })
          .limit(5),
        supabase
          .from("audits")
          .select("id, title, owner, status, created_at")
          .order("created_at", { ascending: false })
          .limit(5),
        supabase
          .from("incidents")
          .select("id, title, owner, status, created_at")
          .order("created_at", { ascending: false })
          .limit(5),
      ]);

      if (!active) return;
      if (
        ncResult.error ||
        ncPrev.error ||
        auditsResult.error ||
        incidentsResult.error ||
        incidentsPrev.error ||
        complianceDueResult.error ||
        complianceOverdueResult.error ||
        trainingResult.error
      ) {
        setError("Unable to load dashboard data. Check Supabase permissions.");
        setLoading(false);
        return;
      }

      const ncRows = ncResult.data ?? [];
      const incidentRows = incidentsResult.data ?? [];
      const trainingRows = trainingResult.data ?? [];
      const trainingExpiring = trainingRows.filter((record) => {
        const due = record.due_date ?? (record.data as { expires_on?: string } | null)?.expires_on;
        if (!due) return false;
        return due <= soonStr && (record.status ?? "assigned") !== "completed";
      }).length;

      const severityCounts = ncRows.reduce(
        (acc, row) => {
          const severity = (row.severity ?? "low").toLowerCase();
          if (severity === "high") acc.high += 1;
          else if (severity === "medium") acc.medium += 1;
          else acc.low += 1;
          return acc;
        },
        { low: 0, medium: 0, high: 0 }
      );

      const highIncidents = incidentRows.filter(
        (row) => (row.severity ?? "").toLowerCase() === "high"
      ).length;

      setMetrics({
        ncOpen: ncResult.count ?? ncRows.length,
        auditsPlanned: auditsResult.count ?? 0,
        incidents: incidentsResult.count ?? incidentRows.length,
        complianceDue: complianceDueResult.count ?? 0,
        complianceOverdue: complianceOverdueResult.count ?? 0,
        trainingExpiring,
        highIncidents,
        trendNc: calcTrend(ncResult.count ?? ncRows.length, ncPrev.count ?? 0),
        trendIncidents: calcTrend(incidentsResult.count ?? incidentRows.length, incidentsPrev.count ?? 0),
        severity: severityCounts,
        recentNc: (recentNc.data ?? []) as ActivityItem[],
        recentAudits: (recentAudits.data ?? []) as ActivityItem[],
        recentIncidents: (recentIncidents.data ?? []) as ActivityItem[],
      });
      setLastUpdated(now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }));
      setLoading(false);
    }

    load();
    return () => {
      active = false;
    };
  }, [range, supabase]);

  const severityTotal = metrics.severity.low + metrics.severity.medium + metrics.severity.high || 1;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-semibold text-[var(--ink)]">Quality Pulse</h2>
          <p className="text-sm text-[var(--muted)]">
            Turn safety, compliance, and quality signals into actionable decisions.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex rounded-full border border-[var(--border)] bg-white p-1 shadow-[var(--shadow)]">
            {ranges.map((option) => (
              <button
                key={option.label}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  option.label === range.label
                    ? "bg-[var(--ink)] text-white"
                    : "text-[var(--muted)] hover:bg-slate-50"
                }`}
                onClick={() => setRange(option)}
                type="button"
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className="text-xs text-[var(--muted)]">
            {loading ? "Updating..." : `Updated ${lastUpdated}`}
          </div>
        </div>
      </div>

      {error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-[var(--border)] bg-white/95 p-6 shadow-[var(--shadow)]">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                Quality Score
              </p>
              <h3 className="mt-3 text-3xl font-semibold text-[var(--ink)]">
                {loading ? "—" : qualityScore}
              </h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Composite of open NCs, overdue compliance, incidents, and training gaps.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/app/nonconformances"
                  className="rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-semibold text-white shadow-[var(--shadow)]"
                >
                  Resolve NCs
                </Link>
                <Link
                  href="/app/compliance_items"
                  className="rounded-full border border-[var(--border)] bg-white px-5 py-2 text-xs font-semibold text-[var(--ink)]"
                >
                  Review Compliance
                </Link>
              </div>
            </div>
            <div
              className="flex h-32 w-32 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(var(--accent) ${qualityScore}%, rgba(15, 23, 42, 0.08) 0)`,
              }}
            >
              <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-xs text-[var(--muted)]">Score</span>
                <span className="text-2xl font-semibold text-[var(--ink)]">
                  {loading ? "—" : qualityScore}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-[var(--border)] bg-white p-5 shadow-[var(--shadow)]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              Pain Areas
            </p>
            <div className="mt-4 grid gap-3">
              <div className="rounded-2xl border border-[var(--border)] bg-slate-50 p-4">
                <p className="text-sm font-semibold text-[var(--ink)]">Open Non-Conformances</p>
                <p className="text-xs text-[var(--muted)]">
                  {loading ? "—" : metrics.ncOpen} items need closure.
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-slate-50 p-4">
                <p className="text-sm font-semibold text-[var(--ink)]">Overdue Compliance</p>
                <p className="text-xs text-[var(--muted)]">
                  {loading ? "—" : metrics.complianceOverdue} tasks overdue.
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-slate-50 p-4">
                <p className="text-sm font-semibold text-[var(--ink)]">Training Expiring</p>
                <p className="text-xs text-[var(--muted)]">
                  {loading ? "—" : metrics.trainingExpiring} certifications due.
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-[var(--border)] bg-white p-5 shadow-[var(--shadow)]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              Live Alerts
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <div className="rounded-2xl bg-slate-50 px-4 py-3">
                {loading ? "Loading alerts..." : `${metrics.highIncidents} high-severity incidents detected.`}
              </div>
              <div className="rounded-2xl bg-slate-50 px-4 py-3">
                {loading ? "Loading alerts..." : `${metrics.complianceDue} compliance tasks due soon.`}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Open Non-Conformances",
            value: metrics.ncOpen,
            trend: metrics.trendNc,
            accent: "bg-rose-100 text-rose-700",
          },
          {
            label: "Audits Planned (30d)",
            value: metrics.auditsPlanned,
            trend: 0,
            accent: "bg-blue-100 text-blue-700",
          },
          {
            label: "Incidents (Range)",
            value: metrics.incidents,
            trend: metrics.trendIncidents,
            accent: "bg-amber-100 text-amber-700",
          },
          {
            label: "Compliance Due Soon",
            value: metrics.complianceDue,
            trend: 0,
            accent: "bg-emerald-100 text-emerald-700",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-3xl border border-[var(--border)] bg-white p-5 shadow-[var(--shadow)]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              {stat.label}
            </p>
            <div className="mt-4 flex items-end justify-between">
              <p className="text-3xl font-semibold text-[var(--ink)]">
                {loading ? "—" : stat.value}
              </p>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${stat.accent}`}>
                {stat.trend === 0 ? "Stable" : `${stat.trend > 0 ? "+" : ""}${stat.trend}%`}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)]">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
            Risk Mix (Open NCs)
          </h3>
          <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-slate-100">
            {[
              { label: "Low", value: metrics.severity.low, color: "bg-emerald-400" },
              { label: "Medium", value: metrics.severity.medium, color: "bg-amber-400" },
              { label: "High", value: metrics.severity.high, color: "bg-rose-500" },
            ].map((segment) => (
              <div
                key={segment.label}
                className={segment.color}
                style={{ width: `${(segment.value / severityTotal) * 100}%` }}
              />
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
            {[
              { label: "Low", value: metrics.severity.low, color: "text-emerald-600" },
              { label: "Medium", value: metrics.severity.medium, color: "text-amber-600" },
              { label: "High", value: metrics.severity.high, color: "text-rose-600" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-slate-50 p-3 text-center">
                <p className={`text-lg font-semibold ${item.color}`}>{loading ? "—" : item.value}</p>
                <p className="text-[var(--muted)]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)]">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
            Compliance Calendar
          </h3>
          <div className="mt-4 space-y-3 text-sm">
            <div className="rounded-2xl border border-[var(--border)] bg-slate-50 p-4">
              <p className="font-semibold text-[var(--ink)]">Due Soon</p>
              <p className="text-xs text-[var(--muted)]">
                {loading ? "—" : `${metrics.complianceDue} tasks due in 30 days`}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-slate-50 p-4">
              <p className="font-semibold text-[var(--ink)]">Overdue</p>
              <p className="text-xs text-[var(--muted)]">
                {loading ? "—" : `${metrics.complianceOverdue} items overdue`}
              </p>
            </div>
          </div>
          <Link
            href="/app/compliance_items"
            className="mt-4 inline-flex rounded-full border border-[var(--border)] bg-white px-4 py-2 text-xs font-semibold text-[var(--ink)]"
          >
            Open Compliance Calendar
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {[
          { title: "Recent Non-Conformances", items: metrics.recentNc, href: "/app/nonconformances" },
          { title: "Recent Audits", items: metrics.recentAudits, href: "/app/audits" },
          { title: "Recent Incidents", items: metrics.recentIncidents, href: "/app/incidents" },
        ].map((section) => (
          <div
            key={section.title}
            className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)]"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                {section.title}
              </h3>
              <Link href={section.href} className="text-xs font-semibold text-[var(--accent)]">
                View all
              </Link>
            </div>
            <div className="mt-4 space-y-3 text-sm">
              {loading ? (
                <p className="text-[var(--muted)]">Loading...</p>
              ) : section.items.length === 0 ? (
                <p className="text-[var(--muted)]">No activity yet.</p>
              ) : (
                section.items.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-[var(--border)] bg-slate-50 p-3">
                    <p className="font-semibold text-[var(--ink)]">
                      {item.title ?? item.name ?? "Untitled"}
                    </p>
                    <p className="text-xs text-[var(--muted)]">
                      {item.owner ?? "Unassigned"} • {formatDate(item.created_at)}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
