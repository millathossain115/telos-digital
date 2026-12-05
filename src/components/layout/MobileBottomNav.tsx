"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Layers,
  Briefcase,
  GitMerge,
  Info,
  Home,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const BOTTOM_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", icon: Home },
  { label: "Services", href: "/services", icon: Layers },
  { label: "Work", href: "/work", icon: Briefcase },
  { label: "Process", href: "/process", icon: GitMerge },
  { label: "About", href: "/about", icon: Info },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <div
      role="navigation"
      aria-label="Mobile navigation bar"
      className="md:hidden fixed bottom-3 inset-x-0 z-40 flex justify-center px-4 pointer-events-none select-none"
    >
      <div className="relative w-full max-w-sm pointer-events-auto">
        {/* Dock Shell */}
        <div className="w-full bg-[#141312]/90 backdrop-blur-xl border border-white/10 rounded-full p-1.5 shadow-[0_12px_32px_rgba(20,19,18,0.45)] flex items-center justify-around gap-1 relative">
          {BOTTOM_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(item.href + "/");

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex flex-col items-center justify-center py-1.5 px-2 rounded-full transition-colors duration-200 group flex-1 ${
                isActive ? "text-white" : "text-neutral-400 hover:text-neutral-200"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobileNavActivePill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-white/[0.1] border border-white/10 -z-10"
                />
              )}

              <div className="relative flex items-center justify-center">
                <Icon
                  className={`w-4 h-4 transition-colors duration-200 ${
                    isActive
                      ? "text-amber-400"
                      : "text-white/60 group-hover:text-white/90"
                  }`}
                />
              </div>

              <span
                className={`text-xs tracking-tight font-medium mt-0.5 leading-none transition-colors ${
                  isActive
                    ? "font-semibold text-white"
                    : "text-white/60 group-hover:text-white/90"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
        </div>
      </div>
    </div>
  );
}
