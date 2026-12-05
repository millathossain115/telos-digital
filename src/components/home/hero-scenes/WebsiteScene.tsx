import { Check, CreditCard, Globe, Package, ShoppingBag } from "lucide-react";

export function WebsiteScene() {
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
