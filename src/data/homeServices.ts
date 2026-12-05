export interface HomeServiceItem {
  id: string;
  tag: string;
  badge: string;
  icon: "zap" | "smartphone" | "layoutGrid";
  title: string;
  description: string;
  deliverables: string[];
  techStack: string[];
  ctaText: string;
}

export const homeServices: HomeServiceItem[] = [
  {
    id: "web-apps",
    tag: "01",
    badge: "Web & SaaS",
    icon: "zap",
    title: "Web Platforms & SaaS",
    description: "Fast Next.js portals, dashboards, and automated Stripe billing built for concurrency.",
    deliverables: [
      "Sub-second page speeds & 99+ Score",
      "Stripe billing, invoices & auth",
      "Real-time admin metrics & telemetry",
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
    ctaText: "Build Web App",
  },
  {
    id: "mobile-apps",
    tag: "02",
    badge: "iOS & Android",
    icon: "smartphone",
    title: "iOS & Android Apps",
    description: "Single-codebase mobile apps launched on App Store and Google Play with smooth gestures.",
    deliverables: [
      "Dual App Store & Google Play launch",
      "FaceID / Biometric authentication",
      "Offline sync & push notification triggers",
    ],
    techStack: ["React Native", "Expo", "SQLite", "Nativewind"],
    ctaText: "Build Mobile App",
  },
  {
    id: "ui-ux",
    tag: "03",
    badge: "Design Systems",
    icon: "layoutGrid",
    title: "UI/UX & Design Systems",
    description: "Atomic Figma components and fluid tokens mapped 1:1 with production Tailwind code.",
    deliverables: [
      "Production-ready Figma UI component kit",
      "Fluid typography & 8pt token library",
      "Clean interactive responsive prototypes",
    ],
    techStack: ["Figma", "Design Tokens", "Tailwind", "Framer Motion"],
    ctaText: "Design Audit",
  },
];
