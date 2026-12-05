"use client";

import {
  Activity,
  ArrowUpRight,
  Building2,
  Check,
  CreditCard,
  Database,
  Globe,
  KeyRound,
  Layers,
  LayoutDashboard,
  Package,
  Phone,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";

export type HeroSlideId = "erp" | "crm" | "admin" | "website";

/* -------------------------------------------------------------------------- */
/* 1. ERP / Revenue & Resource Planning (RRP)                                 */
/* -------------------------------------------------------------------------- */
function ErpScene() {
  const navItems = [
    { label: "Executive Summary", icon: LayoutDashboard, active: true },
    { label: "Revenue Forecast", icon: TrendingUp, active: false },
    { label: "Inventory & SKUs", icon: Package, active: false },
    { label: "Purchase Orders", icon: CreditCard, active: false },
    { label: "Warehouses", icon: Building2, active: false },
    { label: "General Ledger", icon: Layers, active: false },
  ];

  const kpis = [
    { label: "Net Revenue (Q4)", value: "$482,910", delta: "+18.4% YoY", tone: "emerald" },
    { label: "Gross Margin", value: "41.2%", delta: "+2.1 pts", tone: "amber" },
    { label: "Order Fulfillment", value: "98.4%", delta: "142 open POs", tone: "emerald" },
    { label: "Working Capital", value: "$1.18M", delta: "64 days runway", tone: "neutral" },
  ];

  const skus = [
    { code: "SKU-104", name: "CNC Brass Manifold", stock: "1,240", status: "Optimal", value: "$86,800" },
    { code: "SKU-209", name: "Servo Actuator v4", stock: "84", status: "Reorder", value: "$31,920" },
    { code: "SKU-318", name: "Edge Telemetry Node", stock: "620", status: "Optimal", value: "$55,800" },
    { code: "SKU-412", name: "Alloy Chassis Kit", stock: "410", status: "Optimal", value: "$49,200" },
  ];

  return (
    <div className="w-full h-full bg-[#141312] p-5 flex gap-4 text-white select-none">
      {/* ERP Sidebar */}
      <aside className="w-52 shrink-0 rounded-2xl bg-white/[0.03] border border-white/[0.08] p-3.5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between px-2.5 pb-3 mb-2 border-b border-white/[0.07]">
            <span className="text-xs font-semibold tracking-tight text-white">Telos ERP</span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300">
              FY26
            </span>
          </div>
          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`px-2.5 py-2 rounded-lg text-xs flex items-center gap-2.5 ${
                    item.active
                      ? "bg-amber-500/15 text-amber-300 border border-amber-500/25 font-medium"
                      : "text-neutral-400"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs">
          <div className="text-neutral-400 font-mono text-[11px]">Sync Status</div>
          <div className="text-emerald-400 font-mono mt-0.5">3 Warehouses Live</div>
        </div>
      </aside>

      {/* ERP Workspace */}
      <div className="flex-1 flex flex-col gap-3.5 min-w-0">
        {/* Top Toolbar */}
        <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-white">Revenue &amp; Resource Planning</span>
            <span className="text-xs font-mono text-neutral-400">Jul – Dec 2026</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/[0.08] text-xs font-mono text-neutral-300">
              All Regions
            </span>
            <span className="px-2.5 py-1 rounded-md bg-amber-500 text-[#141312] text-xs font-semibold">
              Export Ledger
            </span>
          </div>
        </div>

        {/* 4 Compact KPIs */}
        <div className="grid grid-cols-4 gap-3">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-xl bg-white/[0.04] border border-white/[0.08] px-3.5 py-3">
              <div className="text-[11px] font-mono text-neutral-400">{k.label}</div>
              <div className="mt-1 text-xl font-semibold tabular-nums text-white">{k.value}</div>
              <div
                className={`mt-0.5 text-[11px] font-mono ${
                  k.tone === "emerald"
                    ? "text-emerald-400"
                    : k.tone === "amber"
                    ? "text-amber-400"
                    : "text-neutral-400"
                }`}
              >
                {k.delta}
              </div>
            </div>
          ))}
        </div>

        {/* Main Split: Dual-Curve Area Graph + Inventory Table */}
        <div className="flex-1 grid grid-cols-12 gap-3.5 min-h-0">
          {/* Smooth Multi-Series Revenue vs Cost Area Chart */}
          <div className="col-span-7 rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-white">Recognized Revenue vs. COGS</div>
                <div className="text-[11px] font-mono text-neutral-400">Monthly accrual projection</div>
              </div>
              <div className="flex items-center gap-3 text-[11px] font-mono">
                <span className="flex items-center gap-1.5 text-amber-300">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  Revenue
                </span>
                <span className="flex items-center gap-1.5 text-neutral-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Margin
                </span>
              </div>
            </div>

            <svg viewBox="0 0 540 165" className="w-full h-44 overflow-visible">
              <defs>
                <linearGradient id="erpRevFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="erpMarginFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Gridlines + Y-axis labels */}
              {[
                { y: 20, label: "$120k" },
                { y: 60, label: "$80k" },
                { y: 100, label: "$40k" },
                { y: 140, label: "$0" },
              ].map((g) => (
                <g key={g.label}>
                  <line x1="42" y1={g.y} x2="532" y2={g.y} stroke="rgba(255,255,255,0.07)" strokeDasharray="3 3" />
                  <text x="0" y={g.y + 4} fill="#737373" fontSize="10" fontFamily="monospace">
                    {g.label}
                  </text>
                </g>
              ))}

              {/* Margin Area & Curve */}
              <path
                d="M42 122 C110 116, 175 108, 240 100 C310 92, 380 86, 455 72 C490 66, 515 62, 532 58 L532 140 L42 140 Z"
                fill="url(#erpMarginFill)"
              />
              <path
                d="M42 122 C110 116, 175 108, 240 100 C310 92, 380 86, 455 72 C490 66, 515 62, 532 58"
                fill="none"
                stroke="#34D399"
                strokeWidth="2"
              />

              {/* Revenue Area & Curve */}
              <path
                d="M42 106 C105 94, 175 98, 240 74 C310 50, 380 62, 455 34 C490 22, 515 24, 532 18 L532 140 L42 140 Z"
                fill="url(#erpRevFill)"
              />
              <path
                d="M42 106 C105 94, 175 98, 240 74 C310 50, 380 62, 455 34 C490 22, 515 24, 532 18"
                fill="none"
                stroke="#FBBF24"
                strokeWidth="2.5"
              />

              {/* Highlight point */}
              <circle cx="455" cy="34" r="4" fill="#FBBF24" stroke="#141312" strokeWidth="2" />

              {/* X-axis Months */}
              {[
                { x: 42, m: "Jul" },
                { x: 140, m: "Aug" },
                { x: 238, m: "Sep" },
                { x: 336, m: "Oct" },
                { x: 434, m: "Nov" },
                { x: 514, m: "Dec" },
              ].map((tick) => (
                <text key={tick.m} x={tick.x} y="158" fill="#737373" fontSize="10" fontFamily="monospace">
                  {tick.m}
                </text>
              ))}
            </svg>
          </div>

          {/* Live Stock & Valuation Table */}
          <div className="col-span-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.07]">
              <span className="text-xs font-semibold text-white">Inventory Valuation</span>
              <span className="text-[11px] font-mono text-amber-400">4 Active SKUs</span>
            </div>

            <div className="space-y-2 my-auto">
              {skus.map((sku) => (
                <div
                  key={sku.code}
                  className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-white truncate">{sku.name}</div>
                    <div className="text-[11px] font-mono text-neutral-400">
                      {sku.code} · {sku.stock} units
                    </div>
                  </div>
                  <div className="text-right shrink-0 ml-2">
                    <div className="text-xs font-mono font-semibold tabular-nums text-white">
                      {sku.value}
                    </div>
                    <div
                      className={`text-[10px] font-mono ${
                        sku.status === "Reorder" ? "text-amber-400" : "text-emerald-400"
                      }`}
                    >
                      {sku.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. CRM & Deal Pipeline Workspace                                           */
/* -------------------------------------------------------------------------- */
function CrmScene() {
  const stages = [
    {
      name: "Discovery",
      total: "$320k",
      accent: "bg-neutral-400",
      deals: [
        { company: "Vanguard Freight", owner: "S. Rahman", value: "$180,000", prob: "45%" },
        { company: "Helios Energy", owner: "A. Karim", value: "$140,000", prob: "40%" },
      ],
    },
    {
      name: "Proposal Sent",
      total: "$410k",
      accent: "bg-amber-400",
      deals: [
        { company: "Acme Cloud Ops", owner: "M. Hossain", value: "$245,000", prob: "70%" },
        { company: "Kestrel BioLabs", owner: "S. Rahman", value: "$165,000", prob: "65%" },
      ],
    },
    {
      name: "Security Review",
      total: "$290k",
      accent: "bg-amber-500",
      deals: [
        { company: "Meridian Pay", owner: "M. Hossain", value: "$190,000", prob: "85%" },
        { company: "Atlas Retail", owner: "N. Tasnim", value: "$100,000", prob: "80%" },
      ],
    },
    {
      name: "Closed Won",
      total: "$220k",
      accent: "bg-emerald-400",
      deals: [
        { company: "Nordic Logistics", owner: "M. Hossain", value: "$125,000", prob: "100%" },
        { company: "Kova Health", owner: "A. Karim", value: "$95,000", prob: "100%" },
      ],
    },
  ];

  return (
    <div className="w-full h-full bg-[#141312] p-5 flex flex-col gap-3.5 text-white select-none">
      {/* CRM Top App Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-semibold">Telos CRM · Enterprise Pipeline</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.07] text-xs text-neutral-400 w-56">
            <Search className="w-3.5 h-3.5" />
            <span>Search accounts, deals...</span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <div className="font-mono text-neutral-300">
            Weighted: <span className="text-amber-300 font-semibold tabular-nums">$864,500</span>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-500 text-[#141312] font-semibold">
            <Plus className="w-3.5 h-3.5" />
            New Deal
          </span>
        </div>
      </div>

      {/* Main Split: 4-Stage Kanban + Selected Account Drawer */}
      <div className="flex-1 grid grid-cols-12 gap-3.5 min-h-0">
        {/* Kanban Columns */}
        <div className="col-span-9 grid grid-cols-4 gap-3">
          {stages.map((stage) => (
            <div
              key={stage.name}
              className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/[0.07]">
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${stage.accent}`} />
                    <span className="text-xs font-semibold text-white">{stage.name}</span>
                  </div>
                  <span className="text-[11px] font-mono text-neutral-400 tabular-nums">
                    {stage.total}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {stage.deals.map((deal) => (
                    <div
                      key={deal.company}
                      className="p-3 rounded-xl bg-[#1B1917] border border-white/[0.08] space-y-2"
                    >
                      <div className="flex items-start justify-between gap-1">
                        <span className="text-xs font-semibold text-white leading-snug">
                          {deal.company}
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.06] text-amber-300">
                          {deal.prob}
                        </span>
                      </div>
                      <div className="text-sm font-mono font-semibold tabular-nums text-white">
                        {deal.value}
                      </div>
                      <div className="flex items-center justify-between pt-1.5 border-t border-white/[0.06] text-[11px] font-mono text-neutral-400">
                        <span>{deal.owner}</span>
                        <span className="text-emerald-400">Active</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stage Progress Bar */}
              <div className="pt-2.5 mt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-neutral-400">
                <span>{stage.deals.length} deals</span>
                <span>SLA 24h</span>
              </div>
            </div>
          ))}
        </div>

        {/* Account Detail & Activity Drawer */}
        <aside className="col-span-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <div>
                <div className="text-xs font-mono text-amber-400">Selected Deal</div>
                <div className="text-sm font-semibold text-white mt-0.5">Acme Cloud Ops</div>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-mono">
                70% Win
              </span>
            </div>

            <div className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-neutral-400">Primary Contact</span>
                <span className="text-white font-medium">Sarah Chen, VP Eng</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Contract Value</span>
                <span className="font-mono text-amber-300 tabular-nums">$245,000 ARR</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Target Close</span>
                <span className="font-mono text-neutral-200">Dec 18, 2026</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/[0.07] space-y-2">
              <div className="text-[11px] font-mono text-neutral-400">Recent Timeline</div>
              {[
                { label: "SOC-2 Packet Shared", time: "18m ago" },
                { label: "Architecture Call Logged", time: "Yesterday" },
                { label: "MSA Redline Approved", time: "3d ago" },
              ].map((ev) => (
                <div
                  key={ev.label}
                  className="flex items-center justify-between p-2 rounded-lg bg-white/[0.03] border border-white/[0.05] text-[11px]"
                >
                  <span className="text-neutral-200 truncate">{ev.label}</span>
                  <span className="font-mono text-neutral-500 shrink-0 ml-2">{ev.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between text-xs font-mono text-amber-300">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" />
              Follow-up Due Today
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </aside>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Production Admin Dashboard & Multi-Tenant Control Plane                 */
/* -------------------------------------------------------------------------- */
function AdminScene() {
  const tenants = [
    { org: "acme-enterprise", plan: "Enterprise", mrr: "$4,200/mo", reqs: "2.4M", status: "Healthy" },
    { org: "kestrel-finance", plan: "Growth", mrr: "$1,450/mo", reqs: "890k", status: "Healthy" },
    { org: "nordic-freight", plan: "Enterprise", mrr: "$3,800/mo", reqs: "1.9M", status: "Syncing" },
  ];

  return (
    <div className="w-full h-full bg-[#141312] p-5 flex gap-4 text-white select-none">
      {/* Compact Icon + Label Admin Rail */}
      <aside className="w-48 shrink-0 rounded-2xl bg-white/[0.03] border border-white/[0.08] p-3.5 flex flex-col justify-between">
        <div className="space-y-1">
          <div className="text-xs font-semibold text-white px-2.5 pb-3 mb-2 border-b border-white/[0.07]">
            Admin Console
          </div>
          {[
            { label: "Telemetry", icon: Activity, active: true },
            { label: "Organizations", icon: Building2, active: false },
            { label: "Database", icon: Database, active: false },
            { label: "API Keys", icon: KeyRound, active: false },
            { label: "Security", icon: ShieldCheck, active: false },
            { label: "Settings", icon: Settings, active: false },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`px-2.5 py-2 rounded-lg text-xs flex items-center gap-2.5 ${
                  item.active
                    ? "bg-amber-500/15 text-amber-300 border border-amber-500/25 font-medium"
                    : "text-neutral-400"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>

        <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-[11px] font-mono text-neutral-400">
          Cluster: <span className="text-emerald-400">us-east-1</span>
        </div>
      </aside>

      {/* Main Admin Grid */}
      <div className="flex-1 flex flex-col gap-3.5 min-w-0">
        {/* Top Admin Stats */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: "Active Tenants", val: "1,428", sub: "+42 this week", tone: "emerald" },
            { label: "Monthly MRR", val: "$148,420", sub: "+14.2% net", tone: "amber" },
            { label: "Edge p99 Latency", val: "38ms", sub: "12 global POPs", tone: "emerald" },
            { label: "Error Rate", val: "0.02%", sub: "99.98% SLA", tone: "neutral" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl bg-white/[0.04] border border-white/[0.08] px-3.5 py-2.5">
              <div className="text-[11px] font-mono text-neutral-400">{stat.label}</div>
              <div className="mt-0.5 text-xl font-semibold tabular-nums text-white">{stat.val}</div>
              <div
                className={`text-[11px] font-mono ${
                  stat.tone === "emerald"
                    ? "text-emerald-400"
                    : stat.tone === "amber"
                    ? "text-amber-400"
                    : "text-neutral-400"
                }`}
              >
                {stat.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Middle Row: Smooth Latency Line Graph + Plan Allocation Donut */}
        <div className="grid grid-cols-12 gap-3.5">
          {/* Smooth Multi-Line Graph */}
          <div className="col-span-8 rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-white">24h Edge Response Latency (p50 vs p99)</span>
              <span className="text-[11px] font-mono text-emerald-400">All POPs Nominal</span>
            </div>
            <svg viewBox="0 0 560 115" className="w-full h-28 overflow-visible">
              <defs>
                <linearGradient id="adminArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[18, 48, 78, 102].map((y) => (
                <line key={y} x1="0" y1={y} x2="560" y2={y} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
              ))}
              <path
                d="M0 44 C70 36, 130 52, 200 32 C270 18, 340 42, 420 26 C490 20, 525 28, 560 22 L560 102 L0 102 Z"
                fill="url(#adminArea)"
              />
              <path
                d="M0 44 C70 36, 130 52, 200 32 C270 18, 340 42, 420 26 C490 20, 525 28, 560 22"
                fill="none"
                stroke="#FBBF24"
                strokeWidth="2.2"
              />
              <path
                d="M0 78 C80 74, 150 80, 230 72 C310 68, 390 74, 470 68 C515 66, 540 68, 560 64"
                fill="none"
                stroke="#34D399"
                strokeWidth="2"
              />
            </svg>
          </div>

          {/* Plan Breakdown Donut Ring */}
          <div className="col-span-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4 flex items-center gap-4">
            <svg viewBox="0 0 100 100" className="w-24 h-24 shrink-0 -rotate-90">
              <circle cx="50" cy="50" r="36" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" />
              <circle
                cx="50"
                cy="50"
                r="36"
                fill="none"
                stroke="#FBBF24"
                strokeWidth="12"
                strokeDasharray="122 226"
              />
              <circle
                cx="50"
                cy="50"
                r="36"
                fill="none"
                stroke="#34D399"
                strokeWidth="12"
                strokeDasharray="70 226"
                strokeDashoffset="-122"
              />
            </svg>
            <div className="space-y-2 text-xs flex-1">
              <div className="font-semibold text-white">Plan Mix</div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-amber-300">Enterprise</span>
                <span className="tabular-nums">54%</span>
              </div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-emerald-400">Growth</span>
                <span className="tabular-nums">31%</span>
              </div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-neutral-400">Starter</span>
                <span className="tabular-nums">15%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Tenant Table */}
        <div className="flex-1 rounded-2xl bg-white/[0.03] border border-white/[0.08] px-4 py-3 flex flex-col justify-between">
          <div className="grid grid-cols-5 text-[11px] font-mono text-neutral-400 pb-2 border-b border-white/[0.07]">
            <span className="col-span-2">Organization</span>
            <span>Tier</span>
            <span>24h Requests</span>
            <span className="text-right">MRR / Status</span>
          </div>
          <div className="space-y-1.5 pt-2">
            {tenants.map((t) => (
              <div key={t.org} className="grid grid-cols-5 items-center text-xs py-1">
                <span className="col-span-2 font-mono font-medium text-white">{t.org}</span>
                <span className="text-neutral-300">{t.plan}</span>
                <span className="font-mono tabular-nums text-neutral-300">{t.reqs}</span>
                <span className="text-right font-mono tabular-nums text-amber-300">
                  {t.mrr} · <span className="text-emerald-400">{t.status}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Live Customer-Facing SaaS & Commerce Website Layout                     */
/* -------------------------------------------------------------------------- */
function WebsiteScene() {
  return (
    <div className="w-full h-full bg-[#141312] p-5 flex flex-col justify-between gap-3.5 text-white select-none">
      {/* Realistic Website Navbar */}
      <header className="flex items-center justify-between px-5 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-md bg-amber-500 text-[#141312] font-bold text-xs flex items-center justify-center">
            A
          </div>
          <span className="text-sm font-semibold tracking-tight text-white">
            ATELIER <span className="text-amber-400 font-normal">COMMERCE</span>
          </span>
        </div>

        <nav className="flex items-center gap-6 text-xs text-neutral-300">
          <span className="text-white font-medium">Catalog</span>
          <span>Architecture</span>
          <span>Case Studies</span>
          <span>Pricing</span>
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="text-xs text-neutral-300">Sign in</span>
          <span className="px-3.5 py-1.5 rounded-lg bg-amber-500 text-[#141312] text-xs font-semibold">
            Start Free Trial
          </span>
        </div>
      </header>

      {/* Split Editorial Website Hero */}
      <div className="flex-1 grid grid-cols-12 gap-4 min-h-0">
        {/* Left Website Hero Copy */}
        <div className="col-span-7 rounded-2xl bg-white/[0.03] border border-white/[0.08] p-6 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-[11px] font-mono">
              Global Storefront Engine · v4.2
            </span>
            <h3 className="mt-3 text-3xl font-semibold tracking-tight leading-[1.12] text-white">
              Direct-to-consumer{" "}
              <span className="font-serif italic font-normal text-amber-400">
                storefronts
              </span>{" "}
              built for sub-second checkout.
            </h3>
            <p className="mt-2.5 text-xs text-neutral-300 leading-relaxed max-w-lg">
              Edge-cached product pages, multi-currency pricing, and instant inventory sync across 42 global markets.
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-white/[0.07]">
            <div className="flex items-center gap-2.5">
              <span className="px-4 py-2 rounded-lg bg-amber-500 text-[#141312] text-xs font-semibold">
                Launch Storefront
              </span>
              <span className="px-4 py-2 rounded-lg bg-white/[0.06] border border-white/10 text-white text-xs font-medium">
                View Live Demo
              </span>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-mono text-neutral-400">
              <span>99 Lighthouse</span>
              <span>·</span>
              <span className="text-emerald-400">4.8% Avg CVR</span>
            </div>
          </div>
        </div>

        {/* Right Interactive Product Card Preview */}
        <div className="col-span-5 rounded-2xl bg-[#1A1816] border border-white/[0.08] p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.07]">
            <span className="text-xs font-mono text-amber-400 flex items-center gap-1.5">
              <ShoppingBag className="w-3.5 h-3.5" />
              Featured Drop · 04
            </span>
            <span className="text-[11px] font-mono text-emerald-400">In Stock (48)</span>
          </div>

          <div className="my-2 flex items-center justify-between gap-4">
            <div>
              <div className="text-base font-semibold text-white">Chronograph Field Kit</div>
              <div className="text-xs text-neutral-400 mt-0.5">Brushed Titanium · Sapphire</div>
              <div className="flex items-center gap-2 mt-3">
                <span className="w-4 h-4 rounded-full bg-[#141312] ring-2 ring-amber-400" />
                <span className="w-4 h-4 rounded-full bg-[#B8860B]" />
                <span className="w-4 h-4 rounded-full bg-neutral-400" />
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-mono font-semibold tabular-nums text-white">$240</div>
              <div className="text-[11px] font-mono text-neutral-400">Free 24h Ship</div>
            </div>
          </div>

          <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs text-neutral-300">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              Apple Pay &amp; Stripe Ready
            </span>
            <span className="px-3.5 py-1.5 rounded-lg bg-white text-[#141312] text-xs font-semibold">
              Add to Bag
            </span>
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Website Feature Strip */}
      <div className="grid grid-cols-3 gap-3.5">
        {[
          { icon: Globe, title: "42 Edge Markets", sub: "Automatic localized currency & tax" },
          { icon: CreditCard, title: "180ms Checkout", sub: "Pre-validated payment intents" },
          { icon: Package, title: "Live ERP Sync", sub: "Real-time warehouse stock locks" },
        ].map((feat) => {
          const Icon = feat.icon;
          return (
            <div
              key={feat.title}
              className="rounded-xl bg-white/[0.03] border border-white/[0.08] px-4 py-3 flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400 shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-white truncate">{feat.title}</div>
                <div className="text-[11px] text-neutral-400 truncate">{feat.sub}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function HeroShowcase({ slideId }: { slideId: HeroSlideId }) {
  switch (slideId) {
    case "erp":
      return <ErpScene />;
    case "crm":
      return <CrmScene />;
    case "admin":
      return <AdminScene />;
    case "website":
      return <WebsiteScene />;
  }
}
