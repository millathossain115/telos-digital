"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import type { ServiceModule } from "@/types/services";
import { DualMobileMockup } from "@/components/services/mockups/DualMobileMockup";
import { DualResponsiveMockup } from "@/components/services/mockups/DualResponsiveMockup";
import { LaptopMonitorMockup } from "@/components/services/mockups/LaptopMonitorMockup";
import { SystemMigrationMockup } from "@/components/services/mockups/SystemMigrationMockup";

const moduleVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

interface ServiceModuleCardProps {
  module: ServiceModule;
}

export function ServiceModuleCard({ module }: ServiceModuleCardProps) {
  function renderVisual() {
    switch (module.id) {
      case "web-saas":
        return <LaptopMonitorMockup />;
      case "mobile":
        return <DualMobileMockup />;
      case "ui-ux":
        return <DualResponsiveMockup />;
      case "mvp":
        return <SystemMigrationMockup />;
      default:
        return <LaptopMonitorMockup />;
    }
  }

  return (
    <motion.div
      variants={moduleVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      id={module.id}
      className="scroll-mt-32 p-6 sm:p-9 rounded-3xl bg-gradient-to-br from-[#FFFDF9] via-[#FAF3EB] to-[#F2E7DC] text-[#141312] border border-[#E6DACD] ring-1 ring-inset ring-white/95 shadow-[0_12px_36px_-6px_rgba(35,28,24,0.06)] hover:border-amber-500/40 transition-colors duration-200 relative overflow-hidden group"
    >
      {/* Subtle warm ambient glows */}
      <div className="pointer-events-none absolute -top-16 -right-16 w-80 h-80 rounded-full bg-gradient-to-br from-amber-300/20 via-orange-200/15 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-gradient-to-tr from-amber-400/10 via-rose-200/10 to-transparent blur-2xl" />

      {/* Top Banner Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-black/[0.08] relative z-10">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-[#141312] text-white">
            {module.tag}
          </span>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-amber-500/10 border border-amber-600/20 text-amber-900 font-medium">
            {module.metric}
          </span>
          <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-600/10 border border-emerald-600/20 text-emerald-900 font-medium hidden sm:inline-flex items-center gap-1">
            <span>40-60% less than legacy agencies</span>
          </span>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-[#141312] hover:bg-amber-700 text-white text-xs font-mono font-semibold transition-colors duration-200 group/btn shrink-0"
        >
          <span>Build with Telos</span>
          <ArrowRight className="w-3.5 h-3.5 text-amber-400 group-hover/btn:text-white group-hover/btn:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* Flexible Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
        {/* Left Column */}
        <div className="lg:col-span-6 space-y-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#141312] tracking-tight">
              {module.title}
            </h2>
            <p className="mt-1.5 text-sm font-medium text-amber-800 leading-snug">
              {module.subtitle}
            </p>
          </div>

          <p className="text-xs sm:text-sm text-[#3E3834] leading-relaxed font-normal">
            {module.description}
          </p>

          {/* Target Stack Chips */}
          <div className="pt-1">
            <div className="text-xs font-mono text-[#7A6F66] mb-2 font-medium">
              Target Stack
            </div>
            <div className="flex flex-wrap gap-1.5">
              {module.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-[#FAF8F5] border border-black/[0.08] text-[#141312] font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Compact Highlights Checklist */}
          <div className="pt-2 border-t border-black/[0.06] grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {module.capabilities.slice(0, 4).map((cap) => (
              <div key={cap.label} className="flex items-center gap-2 text-[#2A2522]">
                <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-900 flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                </span>
                <span className="font-medium truncate">{cap.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Dynamic Mockup Container */}
        <div className="lg:col-span-6 flex items-center justify-center">
          {renderVisual()}
        </div>
      </div>
    </motion.div>
  );
}
