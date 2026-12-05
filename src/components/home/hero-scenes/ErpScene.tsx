import {
  Building2,
  CreditCard,
  Layers,
  LayoutDashboard,
  Package,
  TrendingUp,
} from "lucide-react";

export function ErpScene() {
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

              <circle cx="455" cy="34" r="4" fill="#FBBF24" stroke="#141312" strokeWidth="2" />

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
