import { Lock } from "lucide-react";

export function LaptopMonitorMockup() {
  return (
    <div className="w-full flex flex-col items-center">
      {/* Laptop Screen Bezel in light metallic sand */}
      <div className="w-full max-w-[540px] rounded-t-2xl border border-[#D8C9B9] ring-1 ring-inset ring-white bg-[#FAF8F5] p-2 shadow-[0_16px_40px_rgba(35,28,24,0.12)]">
        {/* Web Camera dot */}
        <div className="flex justify-center pb-1">
          <div className="w-1.5 h-1.5 rounded-full bg-neutral-300 border border-neutral-400" />
        </div>

        {/* Display Screen */}
        <div className="rounded-lg bg-white overflow-hidden border border-black/10 text-neutral-800 aspect-[16/10] sm:aspect-auto flex flex-col">
          {/* Browser Chrome Header */}
          <div className="flex items-center justify-between gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-[#F6F2EC] border-b border-black/[0.08] shrink-0">
            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#E8735C]" />
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#E5AC42]" />
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#5FB875]" />
            </div>
            <div className="flex items-center gap-1 px-2 sm:px-3 py-0.5 rounded-md bg-white border border-black/[0.06] text-[8px] sm:text-[9px] font-mono text-neutral-500 min-w-0 flex-1 max-w-44 sm:max-w-48 justify-center">
              <Lock className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
              <span className="truncate">cloud.telos.sh/dashboard</span>
            </div>
            <span className="text-[8px] sm:text-[9px] font-mono font-semibold text-emerald-700 bg-emerald-500/10 px-1.5 py-0.5 rounded whitespace-nowrap shrink-0">
              P95: 38ms
            </span>
          </div>

          {/* SaaS Interface Inside Laptop */}
          <div className="p-2 sm:p-4 space-y-2 sm:space-y-3 bg-[#FAF8F5] flex-1 flex flex-col justify-between">
            {/* Top Metric Cards Row */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              <div className="p-1.5 sm:p-2 rounded-lg bg-white border border-black/[0.05] min-w-0">
                <span className="text-[7px] sm:text-[8px] font-mono text-neutral-400 block uppercase truncate">
                  Realtime MRR
                </span>
                <div className="text-[10px] sm:text-[11px] font-mono font-semibold text-neutral-900 mt-0.5 tabular-nums truncate">
                  $48,200
                </div>
                <span className="hidden sm:block text-[8px] font-mono text-emerald-600 mt-0.5 font-medium">
                  +32.4%
                </span>
              </div>
              <div className="p-1.5 sm:p-2 rounded-lg bg-white border border-black/[0.05] min-w-0">
                <span className="text-[7px] sm:text-[8px] font-mono text-neutral-400 block uppercase truncate">
                  Active Tenants
                </span>
                <div className="text-[10px] sm:text-[11px] font-mono font-semibold text-neutral-900 mt-0.5 tabular-nums truncate">
                  14,280
                </div>
                <span className="hidden sm:block text-[8px] font-mono text-neutral-400 truncate">
                  PostgreSQL Strict
                </span>
              </div>
              <div className="p-1.5 sm:p-2 rounded-lg bg-white border border-black/[0.05] min-w-0">
                <span className="text-[7px] sm:text-[8px] font-mono text-neutral-400 block uppercase truncate">
                  Edge Sync
                </span>
                <div className="text-[10px] sm:text-[11px] font-mono font-semibold text-emerald-600 mt-0.5 truncate">
                  100% OK
                </div>
                <span className="hidden sm:block text-[8px] font-mono text-neutral-400 truncate">
                  Zero Throttling
                </span>
              </div>
            </div>

            {/* Vector Telemetry Line Chart */}
            <div className="p-2 sm:p-2.5 rounded-xl bg-white border border-black/[0.05]">
              <div className="flex items-center justify-between mb-1 sm:mb-1.5">
                <span className="text-[8px] sm:text-[9px] font-mono font-medium text-neutral-600">
                  Throughput Velocity
                </span>
                <span className="text-[7px] sm:text-[8px] font-mono text-amber-800 bg-amber-500/10 px-1.5 py-0.5 rounded font-medium">
                  Live Stream
                </span>
              </div>
              <svg
                className="w-full h-10 sm:h-14 overflow-visible"
                viewBox="0 0 300 55"
                fill="none">
                <path
                  d="M0 42 C45 38, 75 48, 115 28 C155 8, 185 32, 225 15 C265 4, 285 10, 300 6"
                  stroke="#D97706"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M0 42 C45 38, 75 48, 115 28 C155 8, 185 32, 225 15 C265 4, 285 10, 300 6 L300 55 L0 55 Z"
                  fill="url(#laptopAmberGlow)"
                  opacity="0.2"
                />
                <defs>
                  <linearGradient
                    id="laptopAmberGlow"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1">
                    <stop offset="0%" stopColor="#D97706" />
                    <stop offset="100%" stopColor="#FFFFFF" />
                  </linearGradient>
                </defs>
                <circle cx="225" cy="15" r="2.5" fill="#D97706" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Laptop Base & Notch Chassis in light metallic sand */}
      <div className="w-[108%] max-w-[590px] h-3 bg-[#E4D8CA] rounded-b-xl border border-[#D8C9B9] shadow-md relative flex justify-center">
        <div className="w-16 h-1 bg-[#C8B8A6] rounded-b-md" />
      </div>
    </div>
  );
}
