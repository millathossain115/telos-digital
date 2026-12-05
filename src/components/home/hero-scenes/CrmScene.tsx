import { ArrowUpRight, Phone, Plus, Search, Users } from "lucide-react";

export function CrmScene() {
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

              <div className="pt-2.5 mt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-neutral-400">
                <span>{stage.deals.length} deals</span>
                <span>SLA 24h</span>
              </div>
            </div>
          ))}
        </div>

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
