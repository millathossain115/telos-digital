"use client";

import type { ReactNode } from "react";
import {
  Activity,
  Check,
  CreditCard,
  GitBranch,
  Layers,
  LayoutTemplate,
  Lock,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Smartphone,
} from "lucide-react";

export type HeroSlideId = "enterprise" | "commerce" | "mobile" | "design";

interface KpiItem {
  label: string;
  value: string;
  meta: string;
  metaTone?: "emerald" | "amber" | "neutral";
}

interface FeedRow {
  title: string;
  subtitle: string;
  trailing: string;
  subtitleTone?: "amber" | "emerald";
  trailingTone?: "amber" | "neutral";
}

interface ShowcaseFrameProps {
  navTitle: string;
  navItems: string[];
  navFooterTitle: string;
  navFooterSub: string;
  kpis: [KpiItem, KpiItem, KpiItem];
  feedTitle: string;
  feedIcon: ReactNode;
  feedRows: FeedRow[];
  children: ReactNode;
}

const META_TONE_CLASS = {
  emerald: "text-emerald-400",
  amber: "text-amber-400",
  neutral: "text-neutral-400",
} as const;

function ShowcaseFrame({
  navTitle,
  navItems,
  navFooterTitle,
  navFooterSub,
  kpis,
  feedTitle,
  feedIcon,
  feedRows,
  children,
}: ShowcaseFrameProps) {
  return (
    <div className="w-full h-full bg-[#141312] p-4 sm:p-6 lg:p-8 flex gap-4 sm:gap-6 text-white select-none">
      {/* Left Navigation Sidebar */}
      <aside className="hidden md:flex w-48 shrink-0 flex-col justify-between rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4">
        <div className="space-y-1">
          <div className="text-xs font-mono text-neutral-400 px-2.5 pb-2">
            {navTitle}
          </div>
          {navItems.map((label, idx) => (
            <div
              key={label}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between ${
                idx === 0
                  ? "bg-amber-500/15 text-amber-300 border border-amber-500/25"
                  : "text-neutral-400"
              }`}
            >
              <span>{label}</span>
              {idx === 0 && (
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              )}
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-white/[0.08] text-xs font-mono text-neutral-400">
          <div className="text-white/80 font-medium">{navFooterTitle}</div>
          <div>{navFooterSub}</div>
        </div>
      </aside>

      {/* Center Column: KPIs + Main Architecture Panel */}
      <div className="flex-1 flex flex-col gap-4 min-w-0">
        <div className="grid grid-cols-3 gap-3">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl bg-white/[0.04] border border-white/[0.08] p-3 sm:p-4"
            >
              <div className="text-xs font-mono text-neutral-400">
                {kpi.label}
              </div>
              <div className="mt-1 text-lg sm:text-2xl font-semibold tabular-nums text-white">
                {kpi.value}
              </div>
              <div
                className={`mt-1 text-xs font-mono ${
                  META_TONE_CLASS[kpi.metaTone ?? "neutral"]
                }`}
              >
                {kpi.meta}
              </div>
            </div>
          ))}
        </div>

        <div className="flex-1 rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4 sm:p-5 flex flex-col justify-between min-h-[150px]">
          {children}
        </div>
      </div>

      {/* Right Feed Panel */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col gap-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4">
        <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
          <span className="text-xs font-mono text-neutral-300">
            {feedTitle}
          </span>
          {feedIcon}
        </div>
        {feedRows.map((row) => (
          <div
            key={row.title}
            className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]"
          >
            <div>
              <div className="text-xs font-medium text-white">{row.title}</div>
              <div
                className={`text-xs font-mono ${
                  row.subtitleTone === "emerald"
                    ? "text-emerald-400"
                    : "text-amber-400"
                }`}
              >
                {row.subtitle}
              </div>
            </div>
            <span
              className={`text-xs font-mono tabular-nums ${
                row.trailingTone === "amber"
                  ? "text-amber-300 font-semibold"
                  : "text-neutral-400"
              }`}
            >
              {row.trailing}
            </span>
          </div>
        ))}
      </aside>
    </div>
  );
}

function EnterpriseScene() {
  const bars = [38, 52, 46, 68, 61, 79, 74, 92, 86, 96];

  return (
    <ShowcaseFrame
      navTitle="Control Plane"
      navItems={[
        "Overview",
        "Deployments",
        "PostgreSQL",
        "Stripe Billing",
        "Audit Trail",
      ]}
      navFooterTitle="us-east-1"
      navFooterSub="v2.14.0 · Healthy"
      kpis={[
        {
          label: "Monthly ARR",
          value: "$148,420",
          meta: "+18.4% vs last mo",
          metaTone: "emerald",
        },
        {
          label: "Edge Latency",
          value: "42ms",
          meta: "p99 global",
          metaTone: "amber",
        },
        {
          label: "Uptime SLA",
          value: "99.98%",
          meta: "0 incidents",
          metaTone: "neutral",
        },
      ]}
      feedTitle="Recent Releases"
      feedIcon={<GitBranch className="w-3.5 h-3.5 text-amber-400" />}
      feedRows={[
        { title: "api-gateway", subtitle: "v2.14.0", trailing: "4m ago" },
        { title: "billing-worker", subtitle: "v1.9.2", trailing: "2h ago" },
        { title: "edge-auth", subtitle: "v3.1.0", trailing: "6h ago" },
        { title: "search-index", subtitle: "v1.4.8", trailing: "1d ago" },
      ]}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-300">
          <Activity className="w-3.5 h-3.5 text-amber-400" />
          <span>API Request Throughput</span>
        </div>
        <span className="text-xs font-mono text-neutral-400 tabular-nums">
          12.4M req / 24h
        </span>
      </div>

      <div className="mt-4 flex items-end gap-2 sm:gap-3 h-28 sm:h-36">
        {bars.map((height, idx) => (
          <div
            key={idx}
            className="flex-1 rounded-t-md bg-white/[0.08] relative overflow-hidden"
            style={{ height: `${height}%` }}
          >
            <div
              className={`absolute inset-0 ${
                idx >= 8 ? "bg-amber-400" : "bg-amber-500/45"
              }`}
            />
          </div>
        ))}
      </div>
    </ShowcaseFrame>
  );
}

function CommerceScene() {
  return (
    <ShowcaseFrame
      navTitle="Commerce Core"
      navItems={[
        "Storefront",
        "Catalog SKUs",
        "Checkout Flow",
        "Inventory Sync",
        "Settlements",
      ]}
      navFooterTitle="Telos Cart"
      navFooterSub="Multi-currency · Edge"
      kpis={[
        {
          label: "Conversion",
          value: "4.84%",
          meta: "+1.2% vs baseline",
          metaTone: "emerald",
        },
        {
          label: "Gross Volume",
          value: "$89,240",
          meta: "372 orders / 7d",
          metaTone: "amber",
        },
        {
          label: "Checkout LCP",
          value: "310ms",
          meta: "ISR edge cached",
          metaTone: "neutral",
        },
      ]}
      feedTitle="Stripe Checkout Feed"
      feedIcon={<CreditCard className="w-3.5 h-3.5 text-amber-400" />}
      feedRows={[
        {
          title: "#ORD-8492",
          subtitle: "Settled",
          subtitleTone: "emerald",
          trailing: "$240.00",
          trailingTone: "amber",
        },
        {
          title: "#ORD-8491",
          subtitle: "Captured",
          subtitleTone: "emerald",
          trailing: "$510.00",
          trailingTone: "amber",
        },
        {
          title: "#ORD-8490",
          subtitle: "Shipped",
          subtitleTone: "emerald",
          trailing: "$185.00",
          trailingTone: "amber",
        },
        {
          title: "#ORD-8489",
          subtitle: "Settled",
          subtitleTone: "emerald",
          trailing: "$420.00",
          trailingTone: "amber",
        },
      ]}
    >
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-300">
          <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
          <span>atelier-storefront.app</span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-xs text-neutral-400">
          <span className="text-white">Collections</span>
          <span>Lookbook</span>
          <span>Bag (2)</span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-12 gap-3 sm:gap-4 flex-1 items-stretch">
        <div className="col-span-12 sm:col-span-7 rounded-xl bg-white/[0.04] border border-white/[0.08] p-4 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono text-amber-400">
              Autumn Release · 04
            </span>
            <div className="mt-1 text-base sm:text-lg font-medium tracking-tight text-white">
              Modular Leather &amp; Brass Carry
            </div>
            <p className="mt-1 text-xs text-neutral-400 leading-relaxed">
              Edge-rendered PDP with instant variant stock checks.
            </p>
          </div>
          <div className="mt-3 flex items-center justify-between pt-3 border-t border-white/[0.06]">
            <span className="text-sm font-mono font-semibold tabular-nums text-white">
              $240.00
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-amber-500 text-[#141312] text-xs font-semibold">
              Express Checkout
            </span>
          </div>
        </div>

        <div className="hidden sm:grid col-span-5 grid-rows-2 gap-3">
          {[
            { name: "Field Chrono 01", sku: "SKU-401", price: "$320" },
            { name: "Atelier Desk Tray", sku: "SKU-409", price: "$145" },
          ].map((item) => (
            <div
              key={item.sku}
              className="rounded-xl bg-white/[0.03] border border-white/[0.08] px-3.5 py-2.5 flex items-center justify-between"
            >
              <div>
                <div className="text-xs font-medium text-white">{item.name}</div>
                <div className="text-xs font-mono text-neutral-400">
                  {item.sku}
                </div>
              </div>
              <span className="text-xs font-mono font-semibold tabular-nums text-amber-400">
                {item.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    </ShowcaseFrame>
  );
}

function MobileScene() {
  return (
    <ShowcaseFrame
      navTitle="Mobile Runtime"
      navItems={[
        "App Architecture",
        "iOS 18 Binary",
        "Android 15 AAB",
        "SQLite Sync",
        "FaceID Enclave",
      ]}
      navFooterTitle="React Native"
      navFooterSub="60fps · Native UI"
      kpis={[
        {
          label: "Crash-Free",
          value: "99.96%",
          meta: "iOS & Android",
          metaTone: "emerald",
        },
        {
          label: "Cold Start",
          value: "0.78s",
          meta: "Hermes bytecode",
          metaTone: "amber",
        },
        {
          label: "Shared Core",
          value: "94%",
          meta: "Typed API client",
          metaTone: "neutral",
        },
      ]}
      feedTitle="Store Releases"
      feedIcon={<GitBranch className="w-3.5 h-3.5 text-amber-400" />}
      feedRows={[
        { title: "App Store", subtitle: "v3.4.2 · Live", trailing: "100%" },
        { title: "Google Play", subtitle: "v3.4.2 · Live", trailing: "100%" },
        { title: "TestFlight", subtitle: "Build #418", trailing: "QA" },
        { title: "OTA Bundle", subtitle: "1.2 MB diff", trailing: "Synced" },
      ]}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-300">
          <Smartphone className="w-3.5 h-3.5 text-amber-400" />
          <span>Production Screen Flow</span>
        </div>
        <span className="text-xs font-mono text-neutral-400">
          Biometric · Offline-First
        </span>
      </div>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
        <div className="rounded-xl bg-[#1A1816] border border-white/[0.08] p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
            <span>01 · Vault</span>
            <Lock className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="my-2">
            <div className="text-xs text-neutral-400">Treasury Balance</div>
            <div className="text-lg font-semibold tabular-nums text-white">
              $42,890.00
            </div>
          </div>
          <div className="text-xs font-mono text-emerald-400">
            FaceID Verified
          </div>
        </div>

        <div className="hidden sm:flex rounded-xl bg-[#1A1816] border border-white/[0.08] p-3.5 flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
            <span>02 · Activity</span>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="space-y-1.5 my-2 text-xs">
            <div className="flex justify-between">
              <span className="text-neutral-300">Payout</span>
              <span className="font-mono tabular-nums text-emerald-400">
                +$4,200
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-300">Compute</span>
              <span className="font-mono tabular-nums text-neutral-400">
                -$312
              </span>
            </div>
          </div>
          <div className="text-xs font-mono text-amber-400">
            SQLite Local Cache
          </div>
        </div>

        <div className="hidden sm:flex rounded-xl bg-[#1A1816] border border-white/[0.08] p-3.5 flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
            <span>03 · Alerts</span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          </div>
          <div className="my-2">
            <div className="text-xs font-medium text-white">
              Instant Push Engine
            </div>
            <div className="text-xs text-neutral-400 mt-0.5">
              APNs &amp; FCM background sync
            </div>
          </div>
          <div className="text-xs font-mono text-neutral-400">
            &lt; 120ms delivery
          </div>
        </div>
      </div>
    </ShowcaseFrame>
  );
}

function DesignSystemScene() {
  return (
    <ShowcaseFrame
      navTitle="Layer Hierarchy"
      navItems={[
        "PageShell",
        "TopNavbar",
        "HeroGrid",
        "BentoSection",
        "TokenRamp",
      ]}
      navFooterTitle="Figma → Code"
      navFooterSub="1:1 Token Parity"
      kpis={[
        {
          label: "Token Parity",
          value: "100%",
          meta: "Tailwind CSS v4",
          metaTone: "emerald",
        },
        {
          label: "Performance",
          value: "99 / 100",
          meta: "Core Web Vitals",
          metaTone: "amber",
        },
        {
          label: "Spatial Grid",
          value: "4px Base",
          meta: "WCAG AA verified",
          metaTone: "neutral",
        },
      ]}
      feedTitle="Token Inspector"
      feedIcon={<Sliders className="w-3.5 h-3.5 text-amber-400" />}
      feedRows={[
        { title: "--cream-base", subtitle: "#FAF8F5", trailing: "Surface" },
        { title: "--charcoal", subtitle: "#141312", trailing: "Ink" },
        { title: "--gold-accent", subtitle: "#B8860B", trailing: "Accent" },
        { title: "--radius-card", subtitle: "24px", trailing: "Scale" },
      ]}
    >
      <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-300">
          <LayoutTemplate className="w-3.5 h-3.5 text-amber-400" />
          <span>Responsive Grid Canvas · 1440px</span>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400">
          <Check className="w-3 h-3" />
          Accessible
        </span>
      </div>

      <div className="mt-3 grid grid-cols-12 gap-3 flex-1 items-stretch">
        <div className="col-span-12 sm:col-span-8 rounded-xl bg-[#1A1816] border border-white/[0.08] p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-2">
              <span>01 · Editorial Hero</span>
              <span className="text-amber-400">Geist + Serif</span>
            </div>
            <div className="text-base sm:text-lg font-medium tracking-tight text-white">
              Architectural Typography &amp; Hierarchy
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="px-3 py-1 rounded-md bg-amber-500 text-[#141312] text-xs font-semibold">
              Primary
            </span>
            <span className="px-3 py-1 rounded-md bg-white/[0.06] border border-white/10 text-neutral-200 text-xs font-medium">
              Secondary
            </span>
          </div>
        </div>

        <div className="hidden sm:flex col-span-4 flex-col justify-between rounded-xl bg-[#1A1816] border border-white/[0.08] p-3.5">
          <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
            <span>Theme</span>
            <Layers className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="grid grid-cols-4 gap-1.5 my-2">
            <div className="h-7 rounded bg-[#FAF8F5] border border-white/20" />
            <div className="h-7 rounded bg-[#F3EFEA] border border-white/20" />
            <div className="h-7 rounded bg-[#141312] border border-white/30" />
            <div className="h-7 rounded bg-[#B8860B]" />
          </div>
          <div className="text-xs font-mono text-neutral-400">
            4 Semantic Surfaces
          </div>
        </div>
      </div>
    </ShowcaseFrame>
  );
}

export function HeroShowcase({ slideId }: { slideId: HeroSlideId }) {
  switch (slideId) {
    case "enterprise":
      return <EnterpriseScene />;
    case "commerce":
      return <CommerceScene />;
    case "mobile":
      return <MobileScene />;
    case "design":
      return <DesignSystemScene />;
  }
}
