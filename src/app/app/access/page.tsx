"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowser } from "@/lib/supabase/client";

type Profile = {
  id: string;
  full_name: string | null;
  role: string | null;
  created_at?: string;
};

const roles = ["admin", "manager", "auditor", "member"];

export default function AccessPage() {
  const [supabase] = useState(() => getSupabaseBrowser());

  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from("profiles")
        .select("id, full_name, role, created_at")
        .order("created_at", { ascending: false })
        .limit(50);
      if (error) {
        setMessage(error.message);
      } else {
        setProfiles(data ?? []);
      }
    }

    load();
  }, [supabase]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-[var(--ink)]">User Access Management</h2>
        <p className="text-sm text-[var(--muted)]">
          Manage roles and access levels for quality, EHS, and audit teams.
        </p>
      </div>

      {message ? <p className="text-xs text-rose-500">{message}</p> : null}

      <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)]">
        <div className="space-y-3 text-sm">
          {profiles.length === 0 ? (
            <p className="text-[var(--muted)]">No profiles found. Run the seed script to add demo users.</p>
          ) : (
            profiles.map((profile) => (
              <div
                key={profile.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-slate-50 px-4 py-3"
              >
                <div>
                  <p className="font-semibold text-[var(--ink)]">
                    {profile.full_name ?? "Unnamed User"}
                  </p>
                  <p className="text-xs text-[var(--muted)]">{profile.id}</p>
                </div>
                <select
                  className="rounded-full border border-[var(--border)] bg-white px-3 py-2 text-xs font-semibold"
                  value={profile.role ?? "member"}
                  onChange={async (event) => {
                    const nextRole = event.target.value;
                    const { error } = await supabase
                      .from("profiles")
                      .update({ role: nextRole })
                      .eq("id", profile.id);
                    if (error) {
                      setMessage(error.message);
                    } else {
                      setProfiles((prev) =>
                        prev.map((item) =>
                          item.id === profile.id ? { ...item, role: nextRole } : item
                        )
                      );
                    }
                  }}
                >
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
