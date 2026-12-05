"use client";

import { ShieldAlert, X, Check } from "lucide-react";
import type { AboutComparisonRow } from "@/types/about";

interface AboutComparisonSectionProps {
  comparisonRows: AboutComparisonRow[];
}

export function AboutComparisonSection({
  comparisonRows = [],
}: AboutComparisonSectionProps) {
  return (
    <section className="w-full relative bg-[#141312] text-white overflow-hidden">
      {/* Subtle blueprint grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, #f59e0b 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      {/* Ambient directional glows */}
      <div className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 w-80 h-80 bg-amber-600/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/20 mb-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono mb-3">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              <span>The Anti-Agency Thesis</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Traditional Agencies vs.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 whitespace-nowrap">
                Telos Digital
              </span>
            </h2>
          </div>
          <p className="text-neutral-400 text-xs sm:text-sm font-normal max-w-sm leading-relaxed lg:text-right shrink-0">
            Why modern founders avoid bloated retainers and junior outsourcing in favor of our senior architecture group.
          </p>
        </div>

        {/* Comparison Rows */}
        <div className="space-y-3.5">
          {comparisonRows.map((row, idx) => (
            <div
              key={row.criterion}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-amber-500/40 transition-colors items-center"
            >
              {/* Criterion */}
              <div className="md:col-span-3 text-xs sm:text-sm font-mono font-semibold text-amber-300 flex items-center gap-2">
                <span className="text-xs text-neutral-500 font-mono tabular-nums">
                  {String(idx + 1).padStart(2, "0")} ·
                </span>
                <span>{row.criterion}</span>
              </div>

              {/* Traditional Agency Flaw */}
              <div className="md:col-span-4 flex items-center gap-2.5 text-xs text-rose-300/90 p-3 rounded-xl bg-rose-950/20 border border-rose-500/20">
                <X className="w-4 h-4 text-rose-400 shrink-0" />
                <span className="font-medium">{row.traditional}</span>
              </div>

              {/* Telos Advantage */}
              <div className="md:col-span-5 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-white p-3 rounded-xl bg-amber-500/15 border border-amber-500/35">
                <Check className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="tracking-tight text-white">{row.telos}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
