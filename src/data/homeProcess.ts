export interface HomeProcessStep {
  number: string;
  phase: string;
  timeline: string;
  description: string;
  deliverable: string;
  icon: "compass" | "penTool" | "code2" | "rocket";
  badge: string;
  theme: {
    iconBg: string;
    badgeStyle: string;
    accentWash: string;
    numberColor: string;
    spotlight: string;
  };
}

export const homeProcessSteps: HomeProcessStep[] = [
  {
    number: "01",
    phase: "Discovery & Architecture",
    timeline: "Weeks 1–2",
    description:
      "We map out your data models, security boundaries, and edge cases. You receive an interactive system diagram and explicit specs before code is written.",
    deliverable: "Architecture Blueprint & Schema",
    icon: "compass",
    badge: "Foundation",
    theme: {
      iconBg: "bg-amber-500/10 text-amber-700 border-amber-500/25",
      badgeStyle: "bg-amber-50 text-amber-800 border-amber-200",
      accentWash: "from-amber-500/[0.04] via-transparent to-transparent",
      numberColor: "text-amber-200 group-hover:text-amber-600",
      spotlight: "rgba(217, 119, 6, 0.12)",
    },
  },
  {
    number: "02",
    phase: "UI/UX & Design Tokens",
    timeline: "Weeks 2–3",
    description:
      "No placeholder designs. Complete click-through Figma prototypes built with real production variables, responsive layouts, and typed design tokens.",
    deliverable: "Interactive Figma & Tokens",
    icon: "penTool",
    badge: "Interface",
    theme: {
      iconBg: "bg-orange-500/10 text-orange-700 border-orange-500/25",
      badgeStyle: "bg-orange-50 text-orange-800 border-orange-200",
      accentWash: "from-orange-500/[0.04] via-transparent to-transparent",
      numberColor: "text-orange-200 group-hover:text-orange-600",
      spotlight: "rgba(234, 88, 12, 0.12)",
    },
  },
  {
    number: "03",
    phase: "Sprint Execution & CI/CD",
    timeline: "Weeks 3–8",
    description:
      "Bi-weekly deployments to staging environments. 100% typed TypeScript with automated testing pipelines and async video walkthroughs every 14 days.",
    deliverable: "Live Staging Builds Every 14 Days",
    icon: "code2",
    badge: "Velocity",
    theme: {
      iconBg: "bg-blue-500/10 text-blue-700 border-blue-500/25",
      badgeStyle: "bg-blue-50 text-blue-800 border-blue-200",
      accentWash: "from-blue-500/[0.04] via-transparent to-transparent",
      numberColor: "text-blue-200 group-hover:text-blue-600",
      spotlight: "rgba(37, 99, 235, 0.12)",
    },
  },
  {
    number: "04",
    phase: "Launch & IP Handover",
    timeline: "Release & Beyond",
    description:
      "Zero-downtime cutover to cloud production. Complete transfer of 100% source code ownership, documentation runbooks, and ongoing monitoring support.",
    deliverable: "Production Release & Full IP Rights",
    icon: "rocket",
    badge: "Production",
    theme: {
      iconBg: "bg-emerald-500/10 text-emerald-700 border-emerald-500/25",
      badgeStyle: "bg-emerald-50 text-emerald-800 border-emerald-200",
      accentWash: "from-emerald-500/[0.04] via-transparent to-transparent",
      numberColor: "text-emerald-200 group-hover:text-emerald-600",
      spotlight: "rgba(5, 150, 105, 0.12)",
    },
  },
];
