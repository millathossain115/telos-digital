"use client";

import { ConversionCtaBanner } from "@/components/shared/ConversionCtaBanner";
import { EngagementModelsSection } from "@/components/services/EngagementModelsSection";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ServiceModuleCard } from "@/components/services/ServiceModuleCard";
import { servicesData } from "@/data/servicesData";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Database, Server, Smartphone } from "lucide-react";
import Link from "next/link";

const heroVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#141312] flex flex-col font-sans selection:bg-amber-500 selection:text-white">
      <Navbar />

      <main className="flex-1 pt-32 pb-20 relative overflow-hidden">
        {/* Warm Golden Ambient Glows */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
          <div
            className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1200px] h-[750px] rounded-full opacity-50 blur-[140px]"
            style={{
              background: "radial-gradient(50% 50% at 50% 50%, rgba(245, 158, 11, 0.16) 0%, rgba(217, 119, 6, 0.08) 35%, rgba(217, 119, 6, 0.02) 65%, transparent 100%)",
            }}
          />
          <div
            className="absolute top-10 right-0 w-[750px] h-[650px] rounded-full opacity-35 blur-[130px]"
            style={{
              background: "radial-gradient(circle at center, rgba(251, 191, 36, 0.18) 0%, rgba(217, 119, 6, 0.06) 40%, transparent 80%)",
            }}
          />
          <div
            className="absolute top-20 -left-20 w-[550px] h-[500px] rounded-full opacity-25 blur-[120px]"
            style={{
              background: "radial-gradient(circle at center, rgba(245, 158, 11, 0.12) 0%, rgba(217, 119, 6, 0.03) 45%, transparent 75%)",
            }}
          />
        </div>

        {/* Section 1: Overview Header */}
        <motion.section
          variants={heroVariants}
          initial="hidden"
          animate="visible"
          className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16 lg:mb-20 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.08] text-xs font-mono text-amber-800 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                <span>Full-Stack Engineering · v2026.1</span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-semibold tracking-[-0.035em] text-[#141312] leading-[1.08] text-balance">
                Systems built for{" "}
                <span className="italic font-serif font-normal text-transparent bg-clip-text bg-gradient-to-r from-amber-700 via-amber-600 to-amber-500">
                  high concurrency
                </span>
                , scale, and longevity.
              </h1>

              <p className="text-base sm:text-lg text-neutral-600 max-w-xl leading-relaxed font-normal text-pretty">
                We design and ship production software—from database schema
                modeling to hardware-threaded mobile cores and multi-region
                runbooks.
              </p>

              {/* Action Buttons & Trust Line */}
              <div className="pt-1 space-y-3">
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-3 py-3 sm:px-6 sm:py-3.5 rounded-xl bg-[#141312] hover:bg-amber-700 text-white font-semibold text-xs sm:text-sm shadow-sm transition-colors duration-200 group whitespace-nowrap">
                    <span className="sm:hidden">Book Consult</span>
                    <span className="hidden sm:inline">Book Technical Consult</span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 group-hover:text-white transition-colors shrink-0" />
                  </Link>
                  <a
                    href="#engagement"
                    className="inline-flex items-center justify-center gap-2 px-3 py-3 sm:px-5 sm:py-3.5 rounded-xl bg-white border border-black/[0.08] hover:border-amber-500/40 hover:text-amber-800 text-[#141312] text-xs sm:text-sm font-semibold transition-colors duration-200 whitespace-nowrap">
                    <span>Compare Models</span>
                  </a>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 pt-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span>
                    Direct Principal Engineer dialogue · Zero account executives
                    · 100% IP Handover
                  </span>
                </div>
              </div>
              {/* Compact Section Jump Links */}
              <nav
                aria-label="Service capabilities"
                className="hidden md:flex pt-3 flex-wrap items-center gap-2">
                {[
                  { label: "Web & SaaS", href: "#web-saas" },
                  { label: "Mobile", href: "#mobile" },
                  { label: "UI/UX Systems", href: "#ui-ux" },
                  { label: "MVP Accelerator", href: "#mvp" },
                  { label: "Engagement Models", href: "#engagement" },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="px-3 py-1 rounded-full bg-white border border-[#E6DACD] text-xs font-mono text-neutral-700 hover:border-amber-500/50 hover:text-amber-900 transition-colors">
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Right: Clean Architectural Topology Card */}
            <div className="lg:col-span-5 relative">
              <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-[#FFFDF9] via-[#FAF3EB] to-[#F2E7DC] text-[#141312] border border-[#E6DACD] ring-1 ring-inset ring-white/95 shadow-[0_20px_50px_rgba(35,28,24,0.08)] relative overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-black/[0.07] mb-5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-xs font-mono font-semibold text-neutral-800">
                      Live Architecture Topology
                    </span>
                  </div>
                  <span className="text-xs font-mono tabular-nums text-neutral-600">
                    38ms telemetry
                  </span>
                </div>

                {/* Vertical Architectural Rail + 3 Layers */}
                <div className="relative pl-6 space-y-3">
                  <div
                    aria-hidden="true"
                    className="absolute left-[7px] top-5 bottom-5 w-px bg-gradient-to-b from-amber-600/50 via-[#CBBBA8] to-emerald-600/50"
                  />

                  {[
                    {
                      icon: Smartphone,
                      title: "Client Layer",
                      stack: "Next.js 16 · Expo 52",
                      metric: "120Hz",
                      dotClass: "bg-amber-600 ring-amber-500/20",
                    },
                    {
                      icon: Server,
                      title: "Edge Routing & Auth",
                      stack: "Passkeys · Zod Contracts",
                      metric: "P95 < 40ms",
                      dotClass: "bg-[#141312] ring-black/10",
                    },
                    {
                      icon: Database,
                      title: "Data Persistence",
                      stack: "PostgreSQL · Redis",
                      metric: "Multi-Tenant",
                      dotClass: "bg-emerald-600 ring-emerald-500/20",
                    },
                  ].map((node) => {
                    const NodeIcon = node.icon;
                    return (
                      <div key={node.title} className="relative">
                        <span
                          aria-hidden="true"
                          className={`absolute -left-6 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 border-[#FAF5EE] ring-4 ${node.dotClass}`}
                        />
                        <div className="px-3.5 py-3 rounded-2xl bg-white/80 border border-black/[0.05] flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-xl bg-[#FAF8F5] border border-black/[0.06] flex items-center justify-center text-[#141312] shrink-0">
                              <NodeIcon className="w-4 h-4 text-amber-800" />
                            </div>
                            <div className="min-w-0">
                              <span className="text-xs font-semibold text-[#141312] block truncate">
                                {node.title}
                              </span>
                              <span className="text-xs font-mono text-neutral-500 block truncate">
                                {node.stack}
                              </span>
                            </div>
                          </div>
                          <span className="text-xs font-mono tabular-nums text-neutral-700 shrink-0">
                            {node.metric}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Footer spec tag */}
                <div className="mt-5 pt-3.5 border-t border-black/[0.07] flex items-center justify-between text-xs font-mono text-neutral-500">
                  <span>Zero Single Point of Failure</span>
                  <span className="text-amber-800 font-semibold">
                    Continuous CI/CD
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Section 2: Detailed Service Modules */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16 relative z-10">
          {servicesData.modules.map((module) => (
            <ServiceModuleCard key={module.id} module={module} />
          ))}
        </section>

        {/* Section 3: Engagement Models (Comparison) */}
        <EngagementModelsSection models={servicesData.engagementModels} />

        {/* Section 4: Shared Conversion Banner */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20 relative z-10">
          <ConversionCtaBanner
            badge="Architecture First"
            title={
              <>
                Have a product in mind? <br />
                Let’s map out the{" "}
                <em className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500">
                  technical roadmap
                </em>
                .
              </>
            }
            subtitle="Book a 30-minute architectural assessment with our principal engineer. We’ll analyze feasibility, recommend the exact stack, and outline sprint milestones."
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
