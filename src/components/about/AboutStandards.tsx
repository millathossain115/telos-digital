"use client";

import { motion } from "framer-motion";
import type { AboutStandard } from "@/types/about";
import { Users, Timer, ShieldCheck, Globe, Check } from "lucide-react";

interface AboutStandardsProps {
  standards: AboutStandard[];
}

const STANDARD_ICONS: Record<string, typeof Users> = {
  model: Users,
  cadence: Timer,
  ip: ShieldCheck,
  coverage: Globe,
};

export function AboutStandards({ standards }: AboutStandardsProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="p-3 sm:p-4 rounded-3xl bg-gradient-to-b from-[#FAF7F2] via-[#F4ECE1] to-[#EAE0D3] border border-[#DDD3C7] shadow-[0_16px_45px_rgba(20,19,18,0.05)]"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {standards.map((std) => {
          const Icon = STANDARD_ICONS[std.id] || Check;

          return (
            <div
              key={std.id}
              className="relative rounded-2xl p-5 sm:p-6 bg-white/95 border border-black/[0.06] hover:border-amber-500/45 transition-colors duration-200 flex flex-col justify-between group overflow-hidden shadow-2xs"
            >
              {/* Top Row: Icon + Label + Status Dot */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-800 group-hover:bg-[#141210] group-hover:text-amber-300 group-hover:border-[#141210] transition-colors duration-200">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-mono text-amber-900 font-medium">
                    {std.label}
                  </span>
                </div>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
              </div>

              {/* Value */}
              <div className="my-1">
                <div className="text-xl sm:text-2xl font-semibold font-mono tabular-nums text-[#141312] tracking-tight group-hover:text-amber-900 transition-colors">
                  {std.value}
                </div>
              </div>

              {/* Detail Footer */}
              <div className="text-xs text-[#141312]/75 mt-3 font-mono border-t border-black/[0.06] pt-2.5 font-medium flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-amber-600/60 shrink-0" />
                <span className="truncate">{std.detail}</span>
              </div>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
