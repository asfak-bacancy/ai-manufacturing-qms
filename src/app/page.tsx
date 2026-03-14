import Link from "next/link";
import PainPulse from "@/components/PainPulse";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(1200px_600px_at_10%_-10%,rgba(37,99,235,0.18),transparent_60%),radial-gradient(900px_500px_at_90%_10%,rgba(15,118,110,0.16),transparent_55%),linear-gradient(180deg,#f8fafc_0%,#eef2ff_60%,#f8fafc_100%)]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.06)_1px,transparent_1px)] bg-[size:80px_80px] opacity-40" />
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2">
        <div className="h-[420px] w-[420px] rounded-full bg-[conic-gradient(from_220deg,rgba(59,130,246,0.18),rgba(16,185,129,0.16),rgba(59,130,246,0.1))] blur-3xl animate-[float_12s_ease-in-out_infinite]" />
      </div>
      <div className="pointer-events-none absolute -bottom-48 right-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(15,118,110,0.25),transparent_65%)] blur-3xl animate-[float_14s_ease-in-out_infinite]" />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--ink)] text-white shadow-[var(--shadow)]">
            Q
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--muted)]">SmartQMS</p>
            <p className="text-lg font-semibold text-[var(--ink)]">Quality Command Center</p>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-sm text-[var(--muted)] md:flex">
          <a className="transition hover:text-[var(--ink)]" href="#pain">
            Pain Radar
          </a>
          <a className="transition hover:text-[var(--ink)]" href="#platform">
            Platform
          </a>
          <a className="transition hover:text-[var(--ink)]" href="#impact">
            Impact
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/app"
            className="hidden rounded-full border border-[var(--border)] bg-white/80 px-4 py-2 text-xs font-semibold text-[var(--ink)] shadow-sm transition hover:bg-white md:inline-flex"
          >
            Explore Demo
          </Link>
          <Link
            href="/app"
            className="rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-semibold text-white shadow-[var(--shadow)] transition hover:brightness-110"
          >
            Open App
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24">
        <section className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col gap-6">
            <span className="w-fit rounded-full border border-[var(--border)] bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
              Real-Time Quality Intelligence
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-[var(--ink)] md:text-6xl">
              Turn factory pain into live signals your team can act on today.
            </h1>
            <p className="text-lg text-[var(--muted)]">
              SmartQMS streams training lapses, audit gaps, CAPA drift, and safety risk into one command canvas.
              Every team sees what hurts most, who owns it, and what changes the next shift.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/app"
                className="rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow)] transition hover:brightness-110"
              >
                Launch Command Center
              </Link>
              <a
                href="#pain"
                className="rounded-full border border-[var(--border)] bg-white px-6 py-3 text-sm font-semibold text-[var(--ink)] transition hover:bg-slate-50"
              >
                View Live Pain Radar
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[var(--border)] bg-white/80 p-4 shadow-[var(--shadow)]">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                  Audit Prep Time
                </p>
                <p className="mt-2 text-2xl font-semibold text-[var(--ink)]">-42%</p>
                <p className="text-xs text-[var(--muted)]">From 12 days to 7</p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-white/80 p-4 shadow-[var(--shadow)]">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                  CAPA Closure
                </p>
                <p className="mt-2 text-2xl font-semibold text-[var(--ink)]">+31%</p>
                <p className="text-xs text-[var(--muted)]">On-time corrective actions</p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-white/80 p-4 shadow-[var(--shadow)]">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                  Incident Response
                </p>
                <p className="mt-2 text-2xl font-semibold text-[var(--ink)]">2.4 hrs</p>
                <p className="text-xs text-[var(--muted)]">Median containment time</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--muted)]">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/80 px-3 py-1">
                SOC 2 aligned workflows
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/80 px-3 py-1">
                ISO 9001 + 14001 ready
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/80 px-3 py-1">
                Mobile-first inspections
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-[var(--border)] bg-white/90 p-6 shadow-[var(--shadow)] backdrop-blur">
              <PainPulse />
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border)] bg-white/90 p-4 shadow-[var(--shadow)]">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--muted)]">
                  Signal Coverage
                </p>
                <p className="mt-2 text-xl font-semibold text-[var(--ink)]">98% of lines</p>
                <p className="text-xs text-[var(--muted)]">
                  Connected to audits, training, and supplier checks.
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-white/90 p-4 shadow-[var(--shadow)]">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--muted)]">
                  Live Operators
                </p>
                <p className="mt-2 text-xl font-semibold text-[var(--ink)]">214 online</p>
                <p className="text-xs text-[var(--muted)]">Shift-based checklists flowing in.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="pain" className="mt-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">
                Pain Areas, Ranked Live
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[var(--ink)]">
                Your team sees the same pain radar in real time.
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
                SmartQMS converts noisy quality data into prioritized actions. Every tile is tied to an owner, a
                due date, and the exact evidence auditors will ask for next.
              </p>
            </div>
            <Link
              href="/app/nonconformances"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border)] bg-white px-4 py-2 text-xs font-semibold text-[var(--ink)] shadow-sm transition hover:bg-slate-50"
            >
              Explore Pain Boards
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-3xl border border-[var(--border)] bg-white/90 p-5 shadow-[var(--shadow)]">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[var(--ink)]">Audit Readiness</p>
                <span className="rounded-full bg-rose-500/15 px-2 py-0.5 text-[10px] font-semibold text-rose-700">
                  Critical
                </span>
              </div>
              <p className="mt-3 text-sm text-[var(--muted)]">
                Evidence gaps across supplier approvals and work instructions.
              </p>
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-rose-500 to-amber-400" />
              </div>
              <p className="mt-3 text-xs text-[var(--muted)]">7 audits within 21 days</p>
            </div>
            <div className="rounded-3xl border border-[var(--border)] bg-white/90 p-5 shadow-[var(--shadow)]">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[var(--ink)]">Training Drift</p>
                <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                  At Risk
                </span>
              </div>
              <p className="mt-3 text-sm text-[var(--muted)]">
                New SOP rollout without sign-offs in two departments.
              </p>
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[64%] rounded-full bg-gradient-to-r from-amber-400 to-emerald-400" />
              </div>
              <p className="mt-3 text-xs text-[var(--muted)]">34 certifications expiring</p>
            </div>
            <div className="rounded-3xl border border-[var(--border)] bg-white/90 p-5 shadow-[var(--shadow)]">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[var(--ink)]">Supplier Variance</p>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                  Stabilizing
                </span>
              </div>
              <p className="mt-3 text-sm text-[var(--muted)]">
                Incoming inspection rejects down across top three vendors.
              </p>
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[46%] rounded-full bg-gradient-to-r from-emerald-500 to-sky-400" />
              </div>
              <p className="mt-3 text-xs text-[var(--muted)]">2 suppliers in watchlist</p>
            </div>
          </div>
        </section>

        <section id="platform" className="mt-24 grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">Platform</p>
            <h2 className="mt-3 text-3xl font-semibold text-[var(--ink)]">
              One command center for quality, safety, and compliance.
            </h2>
            <p className="mt-3 text-sm text-[var(--muted)]">
              Each workflow is connected to a live KPI, a real owner, and the evidence trail auditors expect.
              The result is less scramble, tighter control, and a clear line from pain to corrective action.
            </p>
            <div className="mt-6 grid gap-4">
              <div className="rounded-2xl border border-[var(--border)] bg-white/90 p-4 shadow-[var(--shadow)]">
                <p className="text-sm font-semibold text-[var(--ink)]">1. Detect</p>
                <p className="text-xs text-[var(--muted)]">
                  Live signals from inspections, incidents, and training.
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-white/90 p-4 shadow-[var(--shadow)]">
                <p className="text-sm font-semibold text-[var(--ink)]">2. Coordinate</p>
                <p className="text-xs text-[var(--muted)]">
                  Route CAPA, approvals, and escalations in one queue.
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-white/90 p-4 shadow-[var(--shadow)]">
                <p className="text-sm font-semibold text-[var(--ink)]">3. Prove</p>
                <p className="text-xs text-[var(--muted)]">
                  Audit-ready evidence linked directly to every corrective action.
                </p>
              </div>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-[var(--border)] bg-white/90 p-5 shadow-[var(--shadow)]">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                Command Views
              </p>
              <p className="mt-3 text-lg font-semibold text-[var(--ink)]">Realtime dashboards</p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Centralized KPIs, drill-down timelines, and owner accountability.
              </p>
            </div>
            <div className="rounded-3xl border border-[var(--border)] bg-white/90 p-5 shadow-[var(--shadow)]">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                Workflow Engine
              </p>
              <p className="mt-3 text-lg font-semibold text-[var(--ink)]">CAPA orchestration</p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Automations, due dates, and escalation playbooks.
              </p>
            </div>
            <div className="rounded-3xl border border-[var(--border)] bg-white/90 p-5 shadow-[var(--shadow)]">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                Mobile Inspections
              </p>
              <p className="mt-3 text-lg font-semibold text-[var(--ink)]">Field-ready checklists</p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Capture evidence instantly with offline-friendly flows.
              </p>
            </div>
            <div className="rounded-3xl border border-[var(--border)] bg-white/90 p-5 shadow-[var(--shadow)]">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                Compliance Library
              </p>
              <p className="mt-3 text-lg font-semibold text-[var(--ink)]">Policy intelligence</p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Versioned documents, training links, and audit readiness.
              </p>
            </div>
          </div>
        </section>

        <section id="impact" className="mt-24">
          <div className="rounded-3xl border border-[var(--border)] bg-[linear-gradient(135deg,rgba(37,99,235,0.12),rgba(15,118,110,0.12))] p-10 shadow-[var(--shadow)]">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">Impact</p>
                <h2 className="mt-3 text-3xl font-semibold text-[var(--ink)]">
                  Make the next shift feel calmer, not chaotic.
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
                  Equip supervisors with a single source of truth and give operators a clear path to close the
                  loops that matter.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/app"
                  className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow)] transition hover:brightness-110"
                >
                  Open SmartQMS
                </Link>
                <Link
                  href="/app/inspections"
                  className="rounded-full border border-[var(--border)] bg-white px-6 py-3 text-sm font-semibold text-[var(--ink)] transition hover:bg-slate-50"
                >
                  Start Mobile Inspection
                </Link>
              </div>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[var(--border)] bg-white/80 p-4">
                <p className="text-xs text-[var(--muted)]">Evidence search time</p>
                <p className="mt-2 text-xl font-semibold text-[var(--ink)]">-55%</p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-white/80 p-4">
                <p className="text-xs text-[var(--muted)]">Line stoppage risk</p>
                <p className="mt-2 text-xl font-semibold text-[var(--ink)]">-27%</p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-white/80 p-4">
                <p className="text-xs text-[var(--muted)]">Operator engagement</p>
                <p className="mt-2 text-xl font-semibold text-[var(--ink)]">+41%</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
