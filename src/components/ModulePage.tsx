"use client";

import { useEffect, useState } from "react";
import type { ModuleConfig, ModuleField } from "@/lib/modules";
import { getSupabaseBrowser } from "@/lib/supabase/client";

type QmsRecord = {
  id: string;
  created_at?: string;
  status?: string;
  owner?: string;
  due_date?: string;
  data?: Record<string, unknown>;
  [key: string]: unknown;
};

function buildPayload(fields: ModuleField[], values: Record<string, string>) {
  const payload: Record<string, unknown> = {};
  const data: Record<string, unknown> = {};

  fields.forEach((field) => {
    const value = values[field.name];
    if (value === undefined || value === "") return;
    if (field.name.startsWith("data.")) {
      const key = field.name.replace("data.", "");
      data[key] = value;
    } else {
      payload[field.name] = value;
    }
  });

  if (Object.keys(data).length > 0) {
    payload.data = data;
  }

  return payload;
}

function recordsToCsv(records: QmsRecord[], fields: ModuleField[]) {
  const headers = ["id", "created_at", ...fields.map((field) => field.name)];
  const rows = records.map((record) =>
    headers
      .map((header) => {
        if (header.startsWith("data.")) {
          const key = header.replace("data.", "");
          return String((record.data as Record<string, unknown> | undefined)?.[key] ?? "");
        }
        return String((record as Record<string, unknown>)[header] ?? "");
      })
      .join(",")
  );
  return [headers.join(","), ...rows].join("\n");
}

function parseCsv(text: string) {
  const lines = text.split(/\r?\n/).filter(Boolean);
  if (lines.length === 0) return [];
  const headers = lines[0].split(",").map((header) => header.trim());
  return lines.slice(1).map((line) => {
    const values = line.split(",").map((value) => value.trim());
    const row: Record<string, string> = {};
    headers.forEach((header, index) => {
      row[header] = values[index] ?? "";
    });
    return row;
  });
}

export default function ModulePage({ module }: { module: ModuleConfig }) {
  const [supabase] = useState(() => getSupabaseBrowser());
  const [records, setRecords] = useState<QmsRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [orgId, setOrgId] = useState<string | null>(null);
  const [siteId, setSiteId] = useState<string | null>(null);
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  const isDocumentModule = module.key === "documents";

  const refreshRecords = async () => {
    const { data, error } = await supabase
      .from(module.table)
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) {
      setMessage(error.message);
    } else {
      setRecords(data ?? []);
    }
  };

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setMessage("");

      const { data: orgData } = await supabase.from("organizations").select("id").limit(1);
      if (active && orgData && orgData.length > 0) {
        setOrgId(orgData[0].id);
      }
      const { data: siteData } = await supabase.from("sites").select("id").limit(1);
      if (active && siteData && siteData.length > 0) {
        setSiteId(siteData[0].id);
      }

      const { data, error } = await supabase
        .from(module.table)
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100);
      if (!active) return;
      if (error) {
        setMessage(error.message);
      } else {
        setRecords(data ?? []);
      }
      setLoading(false);
    }

    load();
    return () => {
      active = false;
    };
  }, [module.table, supabase]);

  const fields = module.fields;
  const includeSite = module.siteScoped === true;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-[var(--ink)]">{module.label}</h2>
          <p className="text-sm text-[var(--muted)]">{module.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-full border border-[var(--border)] bg-white px-4 py-2 text-xs font-semibold"
            onClick={() => {
              const csv = recordsToCsv(records, fields);
              const blob = new Blob([csv], { type: "text/csv" });
              const url = URL.createObjectURL(blob);
              const link = document.createElement("a");
              link.href = url;
              link.download = `${module.key}.csv`;
              link.click();
              URL.revokeObjectURL(url);
            }}
          >
            Export CSV
          </button>
          <label className="cursor-pointer rounded-full border border-[var(--border)] bg-white px-4 py-2 text-xs font-semibold">
            Import CSV
            <input
              type="file"
              accept=".csv"
              className="hidden"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                const text = await file.text();
                const rows = parseCsv(text);
                const payloads = rows.map((row) => ({
                  ...buildPayload(fields, row),
                  organization_id: orgId,
                  ...(includeSite ? { site_id: siteId } : {}),
                }));
                const missingPrimary = payloads.some(
                  (row) =>
                    !String((row as Record<string, unknown>)[module.primaryField] ?? "")
                      .trim()
                );
                if (missingPrimary) {
                  setMessage(`CSV import needs ${module.primaryField} for every row.`);
                  return;
                }
                const { error } = await supabase.from(module.table).insert(payloads);
                if (error) {
                  setMessage(error.message);
                } else {
                  setMessage("CSV imported.");
                  const { data } = await supabase
                    .from(module.table)
                    .select("*")
                    .order("created_at", { ascending: false })
                    .limit(100);
                  setRecords(data ?? []);
                }
              }}
            />
          </label>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)]">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
            Recent {module.label}
          </h3>
          {message ? <p className="mt-2 text-xs text-rose-500">{message}</p> : null}
          {loading ? (
            <p className="mt-6 text-sm text-[var(--muted)]">Loading...</p>
          ) : records.length === 0 ? (
            <p className="mt-6 text-sm text-[var(--muted)]">No records yet. Add the first entry.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {records.map((record) => (
                <div
                  key={record.id}
                  className="rounded-2xl border border-[var(--border)] bg-slate-50 p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[var(--ink)]">
                        {String(record[module.primaryField] ?? record.title ?? record.name ?? "Untitled")}
                      </p>
                      <p className="text-xs text-[var(--muted)]">
                        {record.owner ? `Owner: ${record.owner}` : "Unassigned"}
                      </p>
                    </div>
                    <select
                      className="rounded-full border border-[var(--border)] bg-white px-3 py-1 text-xs font-semibold text-[var(--muted)]"
                      value={String(record.status ?? module.statusOptions[0])}
                      onChange={async (event) => {
                        const nextStatus = event.target.value;
                        const { error } = await supabase
                          .from(module.table)
                          .update({ status: nextStatus })
                          .eq("id", record.id);
                        if (error) {
                          setMessage(error.message);
                        } else {
                          setRecords((prev) =>
                            prev.map((item) =>
                              item.id === record.id ? { ...item, status: nextStatus } : item
                            )
                          );
                        }
                      }}
                    >
                      {module.statusOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  {record.data ? (
                    <div className="mt-2 flex flex-wrap gap-2 text-xs text-[var(--muted)]">
                      {Object.entries(record.data).slice(0, 3).map(([key, value]) => (
                        <span key={key} className="rounded-full bg-white px-2 py-1">
                          {key}: {String(value)}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  {isDocumentModule && record.data && (record.data as Record<string, unknown>).file_url ? (
                    <a
                      className="mt-3 inline-flex rounded-full border border-[var(--border)] bg-white px-3 py-1 text-xs font-semibold text-[var(--ink)]"
                      href={String((record.data as Record<string, unknown>).file_url)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View file
                    </a>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </div>

        <form
          className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)]"
          onSubmit={async (event) => {
            event.preventDefault();
            const form = event.currentTarget;
            if (!form) return;
            setMessage("");
            const formData = new FormData(event.currentTarget);
            const values: Record<string, string> = {};
            fields.forEach((field) => {
              values[field.name] = String(formData.get(field.name) ?? "");
            });
            if (!values[module.primaryField]?.trim()) {
              setMessage(`Please fill ${module.primaryField.replace(/_/g, " ")}`);
              return;
            }
            const payload = buildPayload(fields, values);
            const { data: created, error } = await supabase
              .from(module.table)
              .insert({
                ...payload,
                organization_id: orgId,
                ...(includeSite ? { site_id: siteId } : {}),
                status: payload.status ?? module.statusOptions[0],
              })
              .select("*")
              .single();
            if (error) {
              setMessage(error.message);
              return;
            }

            if (isDocumentModule && uploadFile && created) {
              const filePath = `${orgId ?? "org"}/documents/${created.id}/${uploadFile.name}`;
              const { error: uploadError } = await supabase.storage
                .from("documents")
                .upload(filePath, uploadFile, { upsert: true });
              if (uploadError) {
                setMessage(uploadError.message);
              } else {
                const { data: publicData } = supabase.storage
                  .from("documents")
                  .getPublicUrl(filePath);
                const fileUrl = publicData.publicUrl;
                await supabase
                  .from(module.table)
                  .update({
                    data: {
                      ...(created.data as Record<string, unknown> | null),
                      file_url: fileUrl,
                      file_name: uploadFile.name,
                    },
                  })
                  .eq("id", created.id);
              }
              setUploadFile(null);
            }

            form.reset();
            await refreshRecords();
          }}
        >
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
            Create {module.label}
          </h3>
          <div className="mt-4 space-y-4">
            {fields.map((field) => (
              <div key={field.name}>
                <label className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                  {field.label}
                </label>
                {field.type === "textarea" ? (
                  <textarea
                    name={field.name}
                    required={field.name === module.primaryField}
                    className="mt-2 min-h-[90px] w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
                    placeholder={field.placeholder}
                  />
                ) : field.type === "select" ? (
                  <select
                    name={field.name}
                    required={field.name === module.primaryField}
                    className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
                    defaultValue={field.options?.[0]}
                  >
                    {(field.options ?? module.statusOptions).map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={field.type}
                    name={field.name}
                    required={field.name === module.primaryField}
                    className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
                    placeholder={field.placeholder}
                  />
                )}
              </div>
            ))}
            {isDocumentModule ? (
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                  Upload File
                </label>
                <input
                  type="file"
                  className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-sm"
                  onChange={(event) => {
                    setUploadFile(event.target.files?.[0] ?? null);
                  }}
                />
              </div>
            ) : null}
          </div>
          <button
            type="submit"
            className="mt-6 w-full rounded-2xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white shadow-[var(--shadow)]"
          >
            Save {module.label}
          </button>
        </form>
      </div>
    </div>
  );
}
