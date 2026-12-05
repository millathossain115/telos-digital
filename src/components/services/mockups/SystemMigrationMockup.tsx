"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";

export function SystemMigrationMockup() {
  const [phase, setPhase] = useState<"legacy" | "transition" | "modern">("transition");

  return (
    <div className="w-full rounded-2xl bg-[#FAF8F5] border border-[#E6DACD] p-4 sm:p-5 relative overflow-hidden text-neutral-800">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-black/[0.06]">
        <div className="flex items-center gap-1.5">
          <RefreshCw className="w-3.5 h-3.5 text-amber-700" />
          <span className="text-xs font-mono font-semibold text-neutral-800">
            Architecture Migration
          </span>
        </div>
        <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-black/[0.06] text-[9px] font-mono">
          {(["legacy", "transition", "modern"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPhase(p)}
              className={`px-2 py-0.5 rounded uppercase font-semibold transition-colors cursor-pointer ${
                phase === p ? "bg-[#141312] text-white" : "text-neutral-500 hover:text-neutral-800"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
        <div
          className={`p-3 rounded-2xl border transition-colors ${
            phase === "legacy" ? "border-rose-400 bg-rose-50/50" : "border-black/[0.06] bg-white opacity-65"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono font-semibold text-neutral-600 uppercase">
              Legacy Monolith
            </span>
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-700 font-medium">
              Tech Debt
            </span>
          </div>
          <div className="space-y-1.5 text-[9px] font-mono text-neutral-600">
            <div className="p-1.5 rounded bg-[#FAF8F5] border border-rose-200/80">
              ✖ 6–9 months slow release
            </div>
            <div className="p-1.5 rounded bg-[#FAF8F5] border border-rose-200/80">
              ✖ Server bottlenecks &amp; timeouts
            </div>
            <div className="p-1.5 rounded bg-[#FAF8F5] border border-rose-200/80">
              ✖ Brittle manual deployments
            </div>
          </div>
        </div>

        <div
          className={`p-3 rounded-2xl border transition-colors ${
            phase === "modern" || phase === "transition"
              ? "border-amber-500/40 bg-gradient-to-br from-white to-amber-50/60"
              : "border-black/[0.06] bg-white opacity-65"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono font-semibold text-amber-950 uppercase">
              Telos Accelerator
            </span>
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-800 font-medium">
              6-Week Launch
            </span>
          </div>
          <div className="space-y-1.5 text-[9px] font-mono text-neutral-800">
            <div className="p-1.5 rounded bg-[#FAF8F5] border border-amber-500/20 flex items-center justify-between">
              <span>✔ Typed Next.js + Postgres</span>
              <span className="text-emerald-700 font-semibold">&lt;80ms</span>
            </div>
            <div className="p-1.5 rounded bg-[#FAF8F5] border border-amber-500/20 flex items-center justify-between">
              <span>✔ Automated CI/CD Staging</span>
              <span className="text-amber-800 font-semibold">14-Day</span>
            </div>
            <div className="p-1.5 rounded bg-[#FAF8F5] border border-amber-500/20 flex items-center justify-between">
              <span>✔ 100% Full IP Handover</span>
              <span className="text-emerald-700 font-semibold">Day 1</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3.5 pt-3 border-t border-black/[0.06] flex items-center justify-between text-[10px] font-mono">
        <span className="text-neutral-500">Fixed-Scope Modernization Roadmap</span>
        <span className="text-amber-800 font-semibold">Zero Downtime Handover</span>
      </div>
    </div>
  );
}
