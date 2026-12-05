import type { ProcessPhase } from "@/types/process";

export const processPhases: ProcessPhase[] = [
  {
    "id": "phase-01",
    "step": "PHASE 01",
    "timeframe": "Weeks 1–2",
    "title": "Architecture & Data Modeling",
    "summary": "Zero guesswork. We map domain logic, validate feasibility, and lock an explicit system blueprint.",
    "icon": "compass",
    "deliverables": [
      "System architecture diagram & data topology",
      "Database schema & migration roadmap",
      "Typed API contract specs (REST / tRPC)",
      "Threat model & role-based access control (RBAC)"
    ],
    "clientTouchpoints": [
      "90-min architecture workshop",
      "Async Loom reviews of entity models",
      "Blueprint sign-off"
    ],
    "tooling": [
      "Figma",
      "dbdiagram.io",
      "Notion",
      "GitHub"
    ]
  },
  {
    "id": "phase-02",
    "step": "PHASE 02",
    "timeframe": "Weeks 2–3",
    "title": "UI/UX Design Systems",
    "summary": "Engineered for code. Tokenized components designed directly against real frontend constraints.",
    "icon": "penTool",
    "deliverables": [
      "Click-through Figma prototype of core journeys",
      "Design token library (typography, colors, scales)",
      "Production-ready auto-layout components",
      "WCAG 2.1 AA accessibility audit"
    ],
    "clientTouchpoints": [
      "Weekly design demo",
      "Direct Figma comment reviews",
      "Stakeholder prototype run"
    ],
    "tooling": [
      "Figma",
      "Radix UI",
      "Tailwind CSS"
    ]
  },
  {
    "id": "phase-03",
    "step": "PHASE 03",
    "timeframe": "Weeks 3–8",
    "title": "Sprint Execution & Staging",
    "summary": "Rapid bi-weekly ship cadence. Every pull request triggers live previews and automated end-to-end testing.",
    "icon": "code2",
    "deliverables": [
      "Bi-weekly staging updates on live test URLs",
      "Strictly typed TypeScript (zero type leaks)",
      "Automated Playwright E2E test suites",
      "GitHub Actions CI/CD pipelines"
    ],
    "clientTouchpoints": [
      "Bi-weekly live milestone demo",
      "Direct engineer Slack/Discord channel",
      "Branch preview URLs on demand"
    ],
    "tooling": [
      "Next.js",
      "TypeScript",
      "Playwright",
      "GitHub Actions"
    ]
  },
  {
    "id": "phase-04",
    "step": "PHASE 04",
    "timeframe": "Launch & Beyond",
    "title": "Production Release & Handover",
    "summary": "Zero-downtime cutover to cloud infrastructure, followed by 100% unconditional repo and IP transfer.",
    "icon": "rocket",
    "deliverables": [
      "Zero-downtime DNS & CDN edge configuration",
      "Cloud provisioning (AWS / Supabase / Vercel)",
      "Deployment runbook & environment guide",
      "Full repo, API key, & IP transfer",
      "30-day post-launch warranty & SLA"
    ],
    "clientTouchpoints": [
      "Pre-flight security & load review",
      "Live release monitoring",
      "Team handoff & walkthrough"
    ],
    "tooling": [
      "AWS",
      "Terraform",
      "Cloudflare",
      "Sentry"
    ]
  }
];
