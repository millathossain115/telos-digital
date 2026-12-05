"use client";

import { useState } from "react";
import { Battery, Shield, Wifi } from "lucide-react";

export function DualMobileMockup() {
  const [offline, setOffline] = useState(false);

  return (
    <div className="w-full flex items-center justify-center gap-3 sm:gap-4 py-1">
      {/* 1. iOS Device */}
      <div className="w-[165px] rounded-[30px] border border-[#D8C9B9] ring-1 ring-inset ring-white bg-[#FAF8F5] p-1.5 shadow-[0_14px_32px_-6px_rgba(35,28,24,0.12)] flex flex-col justify-between">
        <div className="rounded-[24px] bg-white overflow-hidden border border-black/[0.05] flex flex-col min-h-[300px] shadow-2xs">
          <div className="px-3 pt-2 pb-1 flex items-center justify-between bg-[#FAF8F5] border-b border-black/[0.04]">
            <span className="text-[8px] font-mono font-bold text-neutral-700">9:41</span>
            <div className="w-9 h-2.5 bg-neutral-800 rounded-full" />
            <div className="flex items-center gap-0.5 text-neutral-600">
              <Wifi className="w-2 h-2" />
              <Battery className="w-2 h-2" />
            </div>
          </div>

          <div className="p-2 space-y-2 flex-1">
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-mono font-bold text-amber-800">Apple iOS</span>
              <span className="text-[7px] font-mono px-1 py-0.5 rounded bg-emerald-500/10 text-emerald-700 font-bold">
                120Hz
              </span>
            </div>

            <div className="p-2 rounded-xl bg-[#FAF8F5] border border-black/[0.04] space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-bold text-neutral-800">FaceID Lock</span>
                <Shield className="w-2.5 h-2.5 text-amber-600" />
              </div>
              <div className="h-1.5 w-full bg-neutral-200 rounded" />
              <div className="h-1.5 w-2/3 bg-neutral-200 rounded" />
            </div>

            <div className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[8px] font-mono text-amber-900 flex items-center justify-between">
              <span>Secure Enclave</span>
              <span className="text-emerald-700 font-bold">PASS</span>
            </div>
          </div>

          <div className="pb-1 pt-0.5 bg-white flex justify-center border-t border-black/[0.03]">
            <div className="w-12 h-0.5 bg-neutral-700 rounded-full" />
          </div>
        </div>
      </div>

      {/* 2. Android Device */}
      <div className="w-[165px] rounded-[22px] border border-[#D8C9B9] ring-1 ring-inset ring-white bg-[#FAF8F5] p-1.5 shadow-[0_14px_32px_-6px_rgba(35,28,24,0.12)] flex flex-col justify-between">
        <div className="rounded-[18px] bg-white overflow-hidden border border-black/[0.05] flex flex-col min-h-[300px] shadow-2xs">
          <div className="px-3 pt-2 pb-1 flex items-center justify-between bg-[#FAF8F5] border-b border-black/[0.04]">
            <span className="text-[8px] font-mono font-bold text-neutral-700">10:00</span>
            <div className="w-2 h-2 rounded-full bg-neutral-700" />
            <div className="flex items-center gap-0.5 text-neutral-600">
              <Wifi className="w-2 h-2" />
              <Battery className="w-2 h-2" />
            </div>
          </div>

          <div className="p-2 space-y-2 flex-1">
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-mono font-bold text-neutral-800">Android</span>
              <button
                type="button"
                onClick={() => setOffline(!offline)}
                className={`text-[7px] font-mono font-bold px-1.5 py-0.5 rounded cursor-pointer ${
                  offline ? "bg-amber-500 text-white" : "bg-neutral-100 text-neutral-700"
                }`}
              >
                {offline ? "SQLite Off" : "Sync On"}
              </button>
            </div>

            <div className="p-2 rounded-xl bg-[#FAF8F5] border border-black/[0.04] space-y-1.5">
              <div className="flex items-center gap-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${offline ? "bg-amber-500" : "bg-emerald-500"}`} />
                <span className="text-[8px] font-bold text-neutral-800">
                  {offline ? "Local Cache" : "Hermes Engine"}
                </span>
              </div>
              <div className="h-1.5 w-full bg-neutral-200 rounded" />
              <div className="h-1.5 w-3/4 bg-neutral-200 rounded" />
            </div>

            <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[8px] font-mono text-emerald-800 flex items-center justify-between">
              <span>Google Play Spec</span>
              <span className="font-bold">v2026.1</span>
            </div>
          </div>

          <div className="pb-1.5 pt-1 bg-white flex justify-around items-center border-t border-black/[0.03] text-neutral-400">
            <div className="w-2 h-2 border border-current rounded-xs" />
            <div className="w-2 h-2 border border-current rounded-full" />
            <div className="w-2 h-2 border-l border-b border-current rotate-45" />
          </div>
        </div>
      </div>
    </div>
  );
}
