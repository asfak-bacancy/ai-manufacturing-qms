"use client";

import { useState } from "react";

const rootCauseRules = [
  { keyword: "leak", cause: "Seal degradation or improper torque" },
  { keyword: "scratch", cause: "Handling procedure not followed" },
  { keyword: "overheat", cause: "Cooling cycle deviation" },
  { keyword: "forklift", cause: "Traffic flow and visibility gaps" },
  { keyword: "vibration", cause: "Fixture alignment or bearing wear" },
  { keyword: "spill", cause: "Containment or labeling failure" },
];

export default function AiLabPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<string[]>([]);
  const [visionMessage, setVisionMessage] = useState("");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-[var(--ink)]">AI Lab</h2>
        <p className="text-sm text-[var(--muted)]">
          Prototype advanced features: predictive analytics, NLP root-cause hints, and computer vision
          workflows.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)]">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
            NLP Root Cause Suggestions
          </h3>
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            className="mt-4 min-h-[140px] w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
            placeholder="Describe an incident or non-conformance..."
          />
          <button
            type="button"
            className="mt-4 rounded-2xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white shadow-[var(--shadow)]"
            onClick={() => {
              const matches = rootCauseRules
                .filter((rule) => input.toLowerCase().includes(rule.keyword))
                .map((rule) => rule.cause);
              setOutput(matches.length > 0 ? matches : ["No strong signal detected. Review process steps."]);
            }}
          >
            Analyze Text
          </button>
          <div className="mt-4 space-y-2 text-sm">
            {output.map((item) => (
              <div key={item} className="rounded-2xl border border-[var(--border)] bg-slate-50 px-4 py-2">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)]">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              Predictive Alerts
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <div className="rounded-2xl border border-[var(--border)] bg-slate-50 px-4 py-3">
                Risk spike predicted for Line 2 (fixture wear probability 68%).
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-slate-50 px-4 py-3">
                Supplier A shows rising defect trend in last 3 shipments.
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)]">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              Computer Vision Prototype
            </h3>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Upload a sample image to simulate defect detection workflow.
            </p>
            <input
              type="file"
              accept="image/*"
              className="mt-4 w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-sm"
              onChange={(event) => {
                if (event.target.files?.[0]) {
                  setVisionMessage("Image received. Simulated defect probability: 12%.");
                }
              }}
            />
            {visionMessage ? (
              <p className="mt-3 rounded-2xl bg-slate-50 px-4 py-2 text-sm">{visionMessage}</p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
