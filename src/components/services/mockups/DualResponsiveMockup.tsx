export function DualResponsiveMockup() {
  return (
    <div className="w-full relative flex items-center justify-center py-4">
      {/* Background Web Browser Screen */}
      <div className="w-full max-w-[440px] rounded-2xl bg-white border border-[#E6DACD] ring-1 ring-inset ring-white p-3 shadow-lg relative z-0">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-black/[0.06]">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-rose-400" />
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
          </div>
          <span className="text-[9px] font-mono text-neutral-400">Desktop 1440px Canvas</span>
          <span className="text-[9px] font-mono font-semibold text-amber-800 bg-amber-500/15 px-1.5 py-0.5 rounded">
            Figma Tokens
          </span>
        </div>

        <div className="space-y-2 p-2 bg-[#FAF8F5] rounded-xl border border-black/[0.04]">
          <div className="flex items-center justify-between">
            <div className="h-3 w-28 bg-neutral-800 rounded" />
            <div className="flex gap-1.5">
              <div className="h-3 w-8 bg-amber-500 rounded" />
              <div className="h-3 w-8 bg-neutral-200 rounded" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="h-14 bg-white rounded-lg border border-black/[0.04] p-1.5">
              <div className="h-2 w-10 bg-amber-200 rounded mb-1" />
              <div className="h-1.5 w-14 bg-neutral-200 rounded" />
            </div>
            <div className="h-14 bg-white rounded-lg border border-black/[0.04] p-1.5">
              <div className="h-2 w-10 bg-neutral-200 rounded mb-1" />
              <div className="h-1.5 w-14 bg-neutral-200 rounded" />
            </div>
            <div className="h-14 bg-white rounded-lg border border-black/[0.04] p-1.5">
              <div className="h-2 w-10 bg-neutral-200 rounded mb-1" />
              <div className="h-1.5 w-14 bg-neutral-200 rounded" />
            </div>
          </div>
          <div className="p-1.5 rounded bg-white border border-black/[0.04] flex items-center justify-between text-[8px] font-mono text-neutral-500">
            <span>--spacing-base: 8px;</span>
            <span className="text-emerald-700 font-bold">1:1 Token Parity</span>
          </div>
        </div>
      </div>

      {/* Foreground Overlapping Mobile Device Wireframe */}
      <div className="absolute right-0 sm:right-6 -bottom-5 w-[140px] h-[260px] rounded-[30px] border border-[#D8C9B9] ring-1 ring-inset ring-white bg-[#FAF8F5] p-1.5 shadow-[0_16px_36px_rgba(35,28,24,0.12),0_2px_4px_rgba(0,0,0,0.02)] z-10 flex flex-col justify-between">
        <div className="flex items-center justify-between px-2 pt-1 pb-1">
          <span className="text-[7px] font-mono font-bold text-neutral-600">9:41</span>
          <div className="w-10 h-2 bg-neutral-300 rounded-full" />
          <div className="w-2.5 h-1.5 bg-neutral-300 rounded-xs" />
        </div>

        <div className="space-y-1.5 p-2 bg-white rounded-[22px] border border-black/[0.05] flex-1 flex flex-col justify-between shadow-2xs">
          <div>
            <div className="flex items-center justify-between text-[7px] font-mono text-neutral-400 mb-1">
              <span>Mobile Token</span>
              <span className="text-emerald-600 font-bold">1:1 Sync</span>
            </div>
            <div className="h-2 w-14 bg-neutral-800 rounded mb-1.5" />
            <div className="h-10 bg-amber-500/10 rounded-lg border border-amber-500/20 p-1.5 flex flex-col justify-center mb-1.5">
              <div className="h-1.5 w-12 bg-amber-600 rounded mb-1" />
              <div className="h-1 w-16 bg-neutral-300 rounded" />
            </div>
            <div className="h-1.5 w-full bg-neutral-100 rounded mb-1" />
            <div className="h-1.5 w-3/4 bg-neutral-100 rounded" />
          </div>

          <div className="pt-1.5 border-t border-black/[0.04] flex justify-around">
            <div className="w-3.5 h-3.5 rounded-full bg-amber-500" />
            <div className="w-3.5 h-3.5 rounded-full bg-neutral-200" />
            <div className="w-3.5 h-3.5 rounded-full bg-neutral-200" />
          </div>
        </div>

        <div className="py-1 flex justify-center">
          <div className="w-12 h-0.5 bg-neutral-300 rounded-full" />
        </div>
      </div>
    </div>
  );
}
