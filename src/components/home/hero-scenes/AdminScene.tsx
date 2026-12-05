import {
  Activity,
  Building2,
  Database,
  KeyRound,
  Settings,
  ShieldCheck,
} from "lucide-react";

export function AdminScene() {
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
