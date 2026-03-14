"use client";

import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { getSupabaseBrowser } from "@/lib/supabase/client";

type AuthState = "loading" | "signedOut" | "signedIn" | "missingEnv";

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const hasEnv = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  const [status, setStatus] = useState<AuthState>(hasEnv ? "loading" : "missingEnv");
  const [session, setSession] = useState<Session | null>(null);
  const [isSignUp, setIsSignUp] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!hasEnv) return;
    const supabase = getSupabaseBrowser();

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null);
      setStatus(data.session ? "signedIn" : "signedOut");
    });

    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setStatus(nextSession ? "signedIn" : "signedOut");
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, [hasEnv]);

  if (status === "missingEnv") {
    return (
      <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center px-6 text-center">
        <h1 className="text-2xl font-semibold">Connect Supabase</h1>
        <p className="mt-3 text-sm text-[var(--muted)]">
          Add your Supabase keys to <span className="font-semibold">.env.local</span> using the
          values in <span className="font-semibold">.env.example</span>.
        </p>
      </div>
    );
  }

  if (status === "signedOut") {
    return (
      <div className="mx-auto flex min-h-screen w-full max-w-xl flex-col items-center justify-center gap-6 px-6">
        <div className="w-full rounded-3xl border border-[var(--border)] bg-white p-8 shadow-[var(--shadow)]">
          <h1 className="text-2xl font-semibold text-[var(--ink)]">
            {isSignUp ? "Create your account" : "Sign in to SmartQMS"}
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Use the demo account from the seed script or create a new one.
          </p>
          <form
            className="mt-6 space-y-4"
            onSubmit={async (event) => {
              event.preventDefault();
              setMessage("");
              const form = event.currentTarget;
              const formData = new FormData(form);
              const email = String(formData.get("email") || "");
              const password = String(formData.get("password") || "");
              try {
                const supabase = getSupabaseBrowser();
                const response = isSignUp
                  ? await supabase.auth.signUp({ email, password })
                  : await supabase.auth.signInWithPassword({ email, password });

                if (response.error) {
                  setMessage(response.error.message);
                } else {
                  setMessage(isSignUp ? "Check your email to confirm the account." : "Signed in.");
                }
              } catch (error) {
                setMessage(error instanceof Error ? error.message : "Auth failed.");
              }
            }}
          >
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                Email
              </label>
              <input
                name="email"
                type="email"
                required
                className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                Password
              </label>
              <input
                name="password"
                type="password"
                required
                className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
                placeholder="••••••••"
              />
            </div>
            {message ? <p className="text-xs text-[var(--muted)]">{message}</p> : null}
            <button
              type="submit"
              className="w-full rounded-2xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white shadow-[var(--shadow)]"
            >
              {isSignUp ? "Create account" : "Sign in"}
            </button>
          </form>
          <button
            className="mt-4 text-xs font-semibold text-[var(--muted)]"
            onClick={() => setIsSignUp((prev) => !prev)}
            type="button"
          >
            {isSignUp ? "Already have an account? Sign in." : "New here? Create an account."}
          </button>
        </div>
        <div className="w-full rounded-2xl border border-dashed border-[var(--border)] bg-white/70 p-4 text-xs text-[var(--muted)]">
          Demo login: <span className="font-semibold">demo@smartqms.io</span> /{" "}
          <span className="font-semibold">DemoPass123!</span>
        </div>
      </div>
    );
  }

  if (status === "signedIn" && session) {
    return <>{children}</>;
  }

  return (
    <div className="mx-auto flex min-h-screen items-center justify-center text-sm text-[var(--muted)]">
      Loading...
    </div>
  );
}
