"use client";

import { useState } from "react";
import { Compass, PenTool, Code2, Rocket, Check } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { homeProcessSteps as STEPS, type HomeProcessStep } from "@/data/homeProcess";

const STEP_ICON_MAP = {
  compass: Compass,
  penTool: PenTool,
  code2: Code2,
  rocket: Rocket,
} as const;

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

function ProcessCard({ step }: { step: HomeProcessStep; index: number }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const Icon = STEP_ICON_MAP[step.icon];

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }

  return (
    <motion.div
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{
        y: -6,
        transition: { type: "spring", stiffness: 380, damping: 26 },
      }}
      className="group relative rounded-3xl bg-gradient-to-b from-white/95 via-[#FCFAF7]/95 to-[#F6EFE6]/95 backdrop-blur-md border border-[#E4D8CA] ring-1 ring-inset ring-white p-7 sm:p-8 flex flex-col justify-between shadow-[0_8px_30px_-6px_rgba(40,28,20,0.08),0_2px_6px_rgba(0,0,0,0.03)] hover:shadow-[0_24px_50px_-12px_rgba(40,28,20,0.14)] hover:border-amber-500/40 transition-all duration-300 overflow-hidden"
    >
      {/* Top ambient color wash */}
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${step.theme.accentWash}`} />

      {/* Dynamic cursor spotlight with step theme glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300 z-10"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, ${step.theme.spotlight}, transparent 70%)`,
        }}
      />

      {/* Top row */}
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          {/* Luminous Orb Icon */}
          <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all duration-300 shadow-xs group-hover:scale-105 ${step.theme.iconBg}`}>
            <Icon className="w-5 h-5 transition-transform group-hover:rotate-6" />
          </div>

          <div className="flex items-center gap-2">
            <span className={`text-xs font-mono px-2.5 py-1 rounded-full border font-semibold ${step.theme.badgeStyle}`}>
              {step.badge}
            </span>
            <span className={`font-mono text-2xl font-bold transition-colors ${step.theme.numberColor}`}>
              {step.number}
            </span>
          </div>
        </div>

        {/* Timeline badge */}
        <div className="inline-block text-[11px] font-mono font-medium text-neutral-600 bg-white/80 px-2.5 py-0.5 rounded-md border border-black/[0.06] mb-3">
          {step.timeline}
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-[#141312] tracking-tight mb-2.5 group-hover:text-black transition-colors">
          {step.phase}
        </h3>

        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal mb-6">
          {step.description}
        </p>
      </div>

      {/* Bottom deliverable footer */}
      <div className="relative z-10 pt-4 border-t border-black/[0.06] bg-gradient-to-b from-transparent to-black/[0.02] -mx-7 -mb-7 sm:-mx-8 sm:-mb-8 px-7 sm:px-8 py-4">
        <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
          <Check className="w-3 h-3 text-emerald-600 stroke-[3]" />
          Key Deliverable:
        </div>
        <div className="text-xs font-semibold text-[#141312] leading-snug">
          {step.deliverable}
        </div>
      </div>
    </motion.div>
  );
}


export function ProcessSection() {
  return (
    <section 
      id="process" 
      className="py-24 sm:py-32 relative overflow-hidden bg-gradient-to-br from-[#E2D2BC] via-[#EFE5D6] to-[#FFFDF9] border-t border-amber-900/[0.12]"
    >
      {/* Visual Ambient Glows aligned to dark-to-light axis */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* Richer warm ochre/amber glow anchor in top-left */}
        <div 
          className="absolute -top-32 -left-32 w-[750px] sm:w-[950px] h-[750px] sm:h-[950px] rounded-full blur-[140px] opacity-75"
          style={{
            background: "radial-gradient(circle, #D97706 0%, #B45309 35%, rgba(180, 83, 9, 0) 70%)",
          }}
        />

        {/* Soft golden light flare at bottom-right */}
        <div 
          className="absolute -bottom-32 -right-32 w-[700px] h-[700px] rounded-full blur-[140px] opacity-60"
          style={{
            background: "radial-gradient(circle, #FEF3C7 0%, #FDE68A 40%, transparent 75%)",
          }}
        />

        {/* Soft tactile micro-grain */}
        <div className="absolute inset-0 bg-noise-overlay opacity-20 mix-blend-soft-light" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-black/[0.08] text-amber-700 text-xs font-mono uppercase tracking-wider mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            How We Ship
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.03em] text-[#141312] leading-[1.15]">
            How we ship,{" "}
            <span className="font-serif italic font-normal text-amber-700">from zero to release</span>.
          </h2>
          <p className="mt-4 text-neutral-600 text-sm sm:text-base leading-relaxed">
            Predictable sprints, bi-weekly live staging demos, and zero black-box surprises.
          </p>
        </div>

        {/* 4 Cards Grid with progression connection line */}
        <div className="relative">
          {/* Subtle horizontal timeline connector line behind cards on desktop */}
          <div className="hidden lg:block absolute top-14 inset-x-12 h-px bg-gradient-to-r from-transparent via-black/[0.08] to-transparent pointer-events-none -z-0" />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10"
          >
            {STEPS.map((step, idx) => (
              <ProcessCard key={step.number} step={step} index={idx} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

