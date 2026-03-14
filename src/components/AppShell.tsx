"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { moduleGroups } from "@/lib/modules";
import { getSupabaseBrowser } from "@/lib/supabase/client";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="hidden border-r border-[var(--border)] bg-white/95 p-6 lg:block">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent)] text-white shadow-[var(--shadow)]">
            Q
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[var(--muted)]">SmartQMS</p>
            <p className="text-sm font-semibold">Control Center</p>
          </div>
        </div>

        <nav className="mt-8 space-y-6 text-sm">
          {moduleGroups.map((group) => (
            <div key={group.name}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                {group.name}
              </p>
              <div className="mt-3 space-y-2">
                {group.modules.map((module) => {
                  const isActive = pathname === `/app/${module.key}`;
                  return (
                    <Link
                      key={module.key}
                      href={`/app/${module.key}`}
                      className={`flex items-center justify-between rounded-2xl px-3 py-2 transition ${
                        isActive
                          ? "bg-[var(--accent)] text-white shadow-[var(--shadow)]"
                          : "hover:bg-slate-50"
                      }`}
                    >
                      <span className="font-medium">{module.label}</span>
                      <span className="text-xs opacity-70">{module.short}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">Labs</p>
            <div className="mt-3 space-y-2">
              <Link
                href="/app/access"
                className={`flex items-center justify-between rounded-2xl px-3 py-2 transition ${
                  pathname === "/app/access"
                    ? "bg-[var(--accent)] text-white shadow-[var(--shadow)]"
                    : "hover:bg-slate-50"
                }`}
              >
                <span className="font-medium">Access</span>
                <span className="text-xs opacity-70">Roles</span>
              </Link>
              <Link
                href="/app/ai-lab"
                className={`flex items-center justify-between rounded-2xl px-3 py-2 transition ${
                  pathname === "/app/ai-lab"
                    ? "bg-[var(--accent)] text-white shadow-[var(--shadow)]"
                    : "hover:bg-slate-50"
                }`}
              >
                <span className="font-medium">AI Lab</span>
                <span className="text-xs opacity-70">Beta</span>
              </Link>
            </div>
          </div>
        </nav>
      </aside>

      <div className="flex min-h-screen flex-col">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] bg-white/90 px-6 py-4">
          <div>
            <h1 className="text-lg font-semibold">SmartQMS Workspace</h1>
            <p className="text-xs text-[var(--muted)]">
              Quality, safety, and compliance in one workflow-driven platform.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <input
              placeholder="Search documents, audits, incidents..."
              className="hidden rounded-full border border-[var(--border)] bg-white px-4 py-2 text-xs outline-none focus:border-[var(--accent)] md:block"
            />
            <button
              className="rounded-full border border-[var(--border)] bg-white px-4 py-2 text-xs font-semibold hover:bg-slate-50"
              onClick={async () => {
                const supabase = getSupabaseBrowser();
                await supabase.auth.signOut();
              }}
              type="button"
            >
              Sign out
            </button>
          </div>
        </header>
        <div className="border-b border-[var(--border)] bg-white px-4 py-3 lg:hidden">
          <div className="flex gap-2 overflow-x-auto text-xs">
            {moduleGroups.flatMap((group) => group.modules).map((module) => {
              const isActive = pathname === `/app/${module.key}`;
              return (
                <Link
                  key={module.key}
                  href={`/app/${module.key}`}
                  className={`whitespace-nowrap rounded-full px-3 py-1 font-semibold ${
                    isActive ? "bg-[var(--accent)] text-white" : "bg-slate-100 text-[var(--muted)]"
                  }`}
                >
                  {module.short}
                </Link>
              );
            })}
            <Link
              href="/app/access"
              className={`whitespace-nowrap rounded-full px-3 py-1 font-semibold ${
                pathname === "/app/access"
                  ? "bg-[var(--accent)] text-white"
                  : "bg-slate-100 text-[var(--muted)]"
              }`}
            >
              Access
            </Link>
            <Link
              href="/app/ai-lab"
              className={`whitespace-nowrap rounded-full px-3 py-1 font-semibold ${
                pathname === "/app/ai-lab"
                  ? "bg-[var(--accent)] text-white"
                  : "bg-slate-100 text-[var(--muted)]"
              }`}
            >
              AI Lab
            </Link>
          </div>
        </div>
        <main className="flex-1 px-6 py-8">{children}</main>
      </div>
    </div>
  );
}
